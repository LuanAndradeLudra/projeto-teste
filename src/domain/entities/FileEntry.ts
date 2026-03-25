export class FileEntry {
  constructor(
    public readonly name: string,
    public readonly url: string,
    public readonly code: string | null = null,
  ) {}
}
