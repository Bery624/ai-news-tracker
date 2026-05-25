import Parser from 'rss-parser';
import { NewsItem } from '../types';
import { SINCE_HOURS, MAX_CONTENT_CHARS } from '../config';

const parser = new Parser({ timeout: 10000 });

function isRecent(date: Date): boolean {
  return date.getTime() >= Date.now() - SINCE_HOURS * 3_600_000;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

export async function fetchRss(feedUrl: string, sourceName: string): Promise<NewsItem[]> {
  try {
    const feed = await parser.parseURL(feedUrl);
    const items: NewsItem[] = [];

    for (const entry of feed.items) {
      if (!entry.pubDate) continue;
      const published = new Date(entry.pubDate);
      if (!isRecent(published)) continue;

      const raw = entry.contentSnippet
        ? entry.contentSnippet
        : stripHtml(entry.content ?? entry.summary ?? '');

      items.push({
        title: entry.title ?? '(no title)',
        url: entry.link ?? feedUrl,
        content: raw.slice(0, MAX_CONTENT_CHARS),
        source: sourceName,
        publishedAt: published,
      });
    }

    return items;
  } catch (err) {
    console.warn(`[RSS] Failed to fetch ${sourceName}: ${(err as Error).message}`);
    return [];
  }
}
