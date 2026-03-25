export interface IFileUnifierRepository {
  unify(filePaths: string[], outputPath: string): Promise<string>;
}
