import path from 'path';
import { DownloadFilesUseCase } from '../../application/use-cases/DownloadFilesUseCase';
import { ScrapeFilesUseCase } from '../../application/use-cases/ScrapeFilesUseCase';
import { UnifyFilesUseCase } from '../../application/use-cases/UnifyFilesUseCase';
import { env } from '../../config/env';
import { Logger } from '../../shared/logger/Logger';
import { FileDownloadRepository } from '../repositories/FileDownloadRepository';
import { FileUnifierRepository } from '../repositories/FileUnifierRepository';
import { ScraperRepository } from '../repositories/ScraperRepository';

export class CrawlingManager {
  private static instance: CrawlingManager;

  private readonly scrapeUseCase: ScrapeFilesUseCase;
  private readonly downloadUseCase: DownloadFilesUseCase;
  private readonly unifyUseCase: UnifyFilesUseCase;
  private readonly logger = Logger.getInstance();

  private constructor() {
    this.scrapeUseCase = new ScrapeFilesUseCase(new ScraperRepository());
    this.downloadUseCase = new DownloadFilesUseCase(new FileDownloadRepository());
    this.unifyUseCase = new UnifyFilesUseCase(new FileUnifierRepository());
  }

  static getInstance(): CrawlingManager {
    if (!CrawlingManager.instance) {
      CrawlingManager.instance = new CrawlingManager();
    }
    return CrawlingManager.instance;
  }

  async run(): Promise<string> {
    const targetUrl = env.targetUrl;
    const downloadsDir = path.resolve(env.downloadsDir);
    const outputPath = path.resolve(env.outputPath);

    this.logger.info(`Crawling: ${targetUrl}`);

    const entries = await this.scrapeUseCase.execute(targetUrl);
    this.logger.info(`Found ${entries.length} files`);

    const results = await this.downloadUseCase.execute(entries, downloadsDir);
    const localPaths = results
      .filter((r) => r.localPath !== null)
      .map((r) => r.localPath as string);

    this.logger.info(`Downloaded ${localPaths.length}/${entries.length} files`);

    const unified = await this.unifyUseCase.execute(localPaths, outputPath);
    this.logger.info(`Archive ready: ${unified}`);

    return unified;
  }

  getOutputPath(): string {
    return path.resolve(env.outputPath);
  }
}
