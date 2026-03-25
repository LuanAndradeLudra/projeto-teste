import { FileEntry } from '../../domain/entities/FileEntry';
import { IFileDownloadRepository } from '../../domain/repositories/IFileDownloadRepository';
import { Logger } from '../../shared/logger/Logger';

export interface DownloadResult {
  entry: FileEntry;
  localPath: string | null;
}

export class DownloadFilesUseCase {
  private readonly logger = Logger.getInstance();

  constructor(private readonly downloader: IFileDownloadRepository) {}

  async execute(entries: FileEntry[], outputDir: string): Promise<DownloadResult[]> {
    const settled = await Promise.allSettled(
      entries.map((entry) => {
        const safe = entry.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const filename = safe.toLowerCase().endsWith('.pdf') ? safe : `${safe}.pdf`;
        return this.downloader.download(entry.url, outputDir, filename).then((localPath) => ({
          entry,
          localPath,
        }));
      }),
    );

    return settled.map((result, i) => {
      if (result.status === 'fulfilled') return result.value;
      this.logger.warn(`Skipping ${entries[i].url}: ${(result.reason as Error).message}`);
      return { entry: entries[i], localPath: null };
    });
  }
}
