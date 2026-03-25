import { UnifyFilesUseCase } from '../../../src/application/use-cases/UnifyFilesUseCase';
import { IFileUnifierRepository } from '../../../src/domain/repositories/IFileUnifierRepository';

const makeUnifier = (): IFileUnifierRepository => ({
  unify: jest.fn().mockResolvedValue('/output/unified.zip'),
});

describe('UnifyFilesUseCase', () => {
  it('passes all paths to the unifier and returns the output path', async () => {
    const unifier = makeUnifier();
    const useCase = new UnifyFilesUseCase(unifier);
    const paths = ['/tmp/file1.pdf', '/tmp/file2.pdf'];

    const result = await useCase.execute(paths, '/output/unified.zip');

    expect(unifier.unify).toHaveBeenCalledWith(paths, '/output/unified.zip');
    expect(result).toBe('/output/unified.zip');
  });

  it('filters out falsy paths before calling the unifier', async () => {
    const unifier = makeUnifier();
    const useCase = new UnifyFilesUseCase(unifier);

    await useCase.execute(['/tmp/ok.pdf', '', '/tmp/other.pdf'], '/output/unified.zip');

    expect(unifier.unify).toHaveBeenCalledWith(
      ['/tmp/ok.pdf', '/tmp/other.pdf'],
      '/output/unified.zip',
    );
  });

  it('propagates errors from the unifier', async () => {
    const unifier: IFileUnifierRepository = {
      unify: jest.fn().mockRejectedValue(new Error('disk full')),
    };
    const useCase = new UnifyFilesUseCase(unifier);

    await expect(useCase.execute(['/tmp/file.pdf'], '/output/unified.zip')).rejects.toThrow(
      'disk full',
    );
  });
});
