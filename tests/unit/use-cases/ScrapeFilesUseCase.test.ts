import { ScrapeFilesUseCase } from '../../../src/application/use-cases/ScrapeFilesUseCase';
import { FileEntry } from '../../../src/domain/entities/FileEntry';
import { IScraperRepository } from '../../../src/domain/repositories/IScraperRepository';

const makeScraper = (entries: FileEntry[] = []): IScraperRepository => ({
  scrape: jest.fn().mockResolvedValue(entries),
});

describe('ScrapeFilesUseCase', () => {
  it('delegates to the repository with the given URL', async () => {
    const entries = [new FileEntry('doc.pdf', 'http://example.com/doc.pdf', 'ABC1')];
    const scraper = makeScraper(entries);
    const useCase = new ScrapeFilesUseCase(scraper);

    const result = await useCase.execute('http://example.com');

    expect(scraper.scrape).toHaveBeenCalledWith('http://example.com');
    expect(result).toEqual(entries);
  });

  it('returns an empty array when the page has no files', async () => {
    const scraper = makeScraper([]);
    const useCase = new ScrapeFilesUseCase(scraper);

    const result = await useCase.execute('http://example.com');

    expect(result).toHaveLength(0);
  });

  it('propagates errors thrown by the repository', async () => {
    const scraper: IScraperRepository = {
      scrape: jest.fn().mockRejectedValue(new Error('timeout')),
    };
    const useCase = new ScrapeFilesUseCase(scraper);

    await expect(useCase.execute('http://example.com')).rejects.toThrow('timeout');
  });
});
