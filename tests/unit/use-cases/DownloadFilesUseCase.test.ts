import { DownloadFilesUseCase } from '../../../src/application/use-cases/DownloadFilesUseCase';
import { FileEntry } from '../../../src/domain/entities/FileEntry';
import { IFileDownloadRepository } from '../../../src/domain/repositories/IFileDownloadRepository';

const makeDownloader = (impl?: Partial<IFileDownloadRepository>): IFileDownloadRepository => ({
  download: jest.fn().mockResolvedValue('/tmp/file.pdf'),
  ...impl,
});

const entries = [
  new FileEntry('file one.pdf', 'http://example.com/file1.pdf'),
  new FileEntry('file-two', 'http://example.com/file2.pdf'),
];

describe('DownloadFilesUseCase', () => {
  it('downloads every entry and returns their local paths', async () => {
    const downloader = makeDownloader();
    const useCase = new DownloadFilesUseCase(downloader);

    const results = await useCase.execute(entries, '/tmp/downloads');

    expect(downloader.download).toHaveBeenCalledTimes(2);
    expect(results.every((r) => r.localPath !== null)).toBe(true);
  });

  it('sanitizes filenames before passing to the downloader', async () => {
    const downloader = makeDownloader();
    const useCase = new DownloadFilesUseCase(downloader);

    await useCase.execute([entries[0]], '/tmp/downloads');

    expect(downloader.download).toHaveBeenCalledWith(
      entries[0].url,
      '/tmp/downloads',
      'file_one.pdf',
    );
  });

  it('appends .pdf extension when missing', async () => {
    const downloader = makeDownloader();
    const useCase = new DownloadFilesUseCase(downloader);

    await useCase.execute([entries[1]], '/tmp/downloads');

    expect(downloader.download).toHaveBeenCalledWith(
      entries[1].url,
      '/tmp/downloads',
      'file-two.pdf',
    );
  });

  it('sets localPath to null for failed downloads without stopping others', async () => {
    const downloader = makeDownloader({
      download: jest
        .fn()
        .mockRejectedValueOnce(new Error('404'))
        .mockResolvedValue('/tmp/file2.pdf'),
    });
    const useCase = new DownloadFilesUseCase(downloader);

    const results = await useCase.execute(entries, '/tmp/downloads');

    expect(results[0].localPath).toBeNull();
    expect(results[1].localPath).toBe('/tmp/file2.pdf');
  });
});
