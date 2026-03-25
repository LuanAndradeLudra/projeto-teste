import { load } from 'cheerio';
import { FileEntry } from '../../domain/entities/FileEntry';
import { IScraperRepository } from '../../domain/repositories/IScraperRepository';
import { HttpClient } from '../http/HttpClient';

export class ScraperRepository implements IScraperRepository {
  private readonly http = HttpClient.getInstance();

  async scrape(url: string): Promise<FileEntry[]> {
    const { data } = await this.http.get<string>(url);
    const $ = load(data);
    const entries: FileEntry[] = [];

    $('li').each((_, el) => {
      const anchor = $(el).find('a').first();
      const href = anchor.attr('href');
      if (!href) return;

      const resolvedUrl = new URL(href, url).toString();
      const rawText = $(el).text().trim();
      const name = anchor.text().trim() || rawText;
      const code = rawText.match(/\[([^\]]+)\]/)?.[1] ?? null;

      entries.push(new FileEntry(name, resolvedUrl, code));
    });

    return entries;
  }
}
