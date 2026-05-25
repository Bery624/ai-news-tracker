import { fetchRss } from './rss';
import { fetchReddit } from './reddit';
import { fetchYouTube } from './youtube';
import { NewsItem } from '../types';

// RSS feeds — updated daily, no scraping needed
const RSS_SOURCES = [
  { name: 'TLDR AI',          url: 'https://tldr.tech/api/rss/ai' },
  { name: 'VentureBeat AI',   url: 'https://venturebeat.com/category/ai/feed/' },
  { name: 'Hugging Face Blog',url: 'https://huggingface.co/blog/feed.xml' },
  { name: "Ben's Bites",      url: 'https://bensbites.substack.com/feed' },
  { name: 'The Rundown AI',   url: 'https://rss.beehiiv.com/feeds/2R3C6Bt5wj.xml' },
];

export async function fetchAllNews(): Promise<NewsItem[]> {
  console.log('Fetching news from all sources...');

  const [rssResults, redditItems, youtubeItems] = await Promise.allSettled([
    Promise.all(RSS_SOURCES.map(s => fetchRss(s.url, s.name))),
    fetchReddit(),
    fetchYouTube(),
  ]);

  const allItems: NewsItem[] = [];

  if (rssResults.status === 'fulfilled') {
    allItems.push(...rssResults.value.flat());
  } else {
    console.error('RSS fetch failed:', rssResults.reason);
  }
  if (redditItems.status === 'fulfilled') {
    allItems.push(...redditItems.value);
  } else {
    console.error('Reddit fetch failed:', redditItems.reason);
  }
  if (youtubeItems.status === 'fulfilled') {
    allItems.push(...youtubeItems.value);
  } else {
    console.error('YouTube fetch failed:', youtubeItems.reason);
  }

  // Sort newest first
  allItems.sort((a, b) => b.publishedAt.getTime() - a.publishedAt.getTime());

  console.log(`Fetched ${allItems.length} items total.`);
  return allItems;
}
