import fs from 'fs';
import path from 'path';
import { IFileDownloadRepository } from '../../domain/repositories/IFileDownloadRepository';
import { HttpClient } from '../http/HttpClient';

export class FileDownloadRepository implements IFileDownloadRepository {
  private readonly http = HttpClient.getInstance();

  async download(url: string, outputDir: string, filename: string): Promise<string> {
    await fs.promises.mkdir(outputDir, { recursive: true });

    const filePath = path.join(outputDir, filename);
    const response = await this.http.getStream(url);

    return new Promise((resolve, reject) => {
      const writer = fs.createWriteStream(filePath);
      response.data.pipe(writer);
      writer.on('finish', () => resolve(filePath));
      writer.on('error', reject);
    });
  }
}
