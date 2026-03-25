export interface IFileDownloadRepository {
  download(url: string, outputDir: string, filename: string): Promise<string>;
}
