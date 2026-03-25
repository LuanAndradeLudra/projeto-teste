import archiver from 'archiver';
import fs from 'fs';
import path from 'path';
import { IFileUnifierRepository } from '../../domain/repositories/IFileUnifierRepository';

export class FileUnifierRepository implements IFileUnifierRepository {
  async unify(filePaths: string[], outputPath: string): Promise<string> {
    await fs.promises.mkdir(path.dirname(outputPath), { recursive: true });

    return new Promise((resolve, reject) => {
      const output = fs.createWriteStream(outputPath);
      const archive = archiver('zip', { zlib: { level: 9 } });

      output.on('close', () => resolve(outputPath));
      archive.on('error', reject);
      archive.pipe(output);

      for (const filePath of filePaths) {
        archive.file(filePath, { name: path.basename(filePath) });
      }

      archive.finalize();
    });
  }
}
