import { fetchRss } from './rss';
import { NewsItem } from '../types';

const CHANNELS = [
  { name: 'Andrej Karpathy', id: 'UCHnyfMqiRRG1u-2MsSQLbXA' },
  { name: 'Matt Wolfe',      id: 'UChpleBmo18P08aKCIgti38g' },
  { name: 'Matthew Berman',  id: 'UCawZsQWqfGSbCI5yjkdVkTA' },
];

export async function fetchYouTube(): Promise<NewsItem[]> {
  const results = await Promise.all(
    CHANNELS.map(ch =>
      fetchRss(`https://www.youtube.com/feeds/videos.xml?channel_id=${ch.id}`, `YouTube – ${ch.name}`)
    )
  );
  return results.flat();
}
