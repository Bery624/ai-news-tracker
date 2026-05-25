import axios from 'axios';
import { NewsItem } from '../types';
import { SINCE_HOURS, MAX_CONTENT_CHARS } from '../config';

const MIN_UPVOTES = 50;
const SUBREDDITS = ['LocalLLaMA', 'MachineLearning'];

interface RedditPost {
  title: string;
  selftext: string;
  score: number;
  created_utc: number;
  permalink: string;
}

async function fetchSubreddit(sub: string, cutoffSecs: number): Promise<NewsItem[]> {
  const res = await axios.get<{ data: { children: { data: RedditPost }[] } }>(
    `https://www.reddit.com/r/${sub}/hot.json?limit=25`,
    { headers: { 'User-Agent': 'ai-news-bot/1.0' }, timeout: 10000 }
  );

  return res.data.data.children
    .map(c => c.data)
    .filter(p => p.created_utc >= cutoffSecs && p.score >= MIN_UPVOTES)
    .map(p => ({
      title: p.title,
      url: `https://reddit.com${p.permalink}`,
      content: (p.selftext.slice(0, MAX_CONTENT_CHARS) || '(link post)'),
      source: `Reddit r/${sub}`,
      publishedAt: new Date(p.created_utc * 1000),
    }));
}

export async function fetchReddit(): Promise<NewsItem[]> {
  const cutoffSecs = (Date.now() - SINCE_HOURS * 3_600_000) / 1000;

  const results = await Promise.allSettled(
    SUBREDDITS.map(sub => fetchSubreddit(sub, cutoffSecs))
  );

  return results.flatMap((r, i) => {
    if (r.status === 'fulfilled') return r.value;
    console.warn(`[Reddit] Failed r/${SUBREDDITS[i]}: ${(r.reason as Error).message}`);
    return [];
  });
}
