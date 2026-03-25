import { IFileUnifierRepository } from '../../domain/repositories/IFileUnifierRepository';

export class UnifyFilesUseCase {
  constructor(private readonly unifier: IFileUnifierRepository) {}

  execute(filePaths: string[], outputPath: string): Promise<string> {
    const valid = filePaths.filter(Boolean);
    return this.unifier.unify(valid, outputPath);
  }
}
