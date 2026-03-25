import { FileEntry } from '../../domain/entities/FileEntry';
import { IScraperRepository } from '../../domain/repositories/IScraperRepository';

export class ScrapeFilesUseCase {
  constructor(private readonly scraper: IScraperRepository) {}

  execute(url: string): Promise<FileEntry[]> {
    return this.scraper.scrape(url);
  }
}
