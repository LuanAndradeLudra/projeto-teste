import { FileEntry } from '../entities/FileEntry';

export interface IScraperRepository {
  scrape(url: string): Promise<FileEntry[]>;
}
