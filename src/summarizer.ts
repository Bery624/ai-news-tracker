import { GoogleGenerativeAI } from '@google/generative-ai';
import { NewsItem, SourceSummary, DailyReport } from './types';
import { MAX_CONTENT_CHARS, MAX_ITEMS_PER_SOURCE } from './config';

const apiKey = process.env.GEMINI_API_KEY;
if (!apiKey) throw new Error('GEMINI_API_KEY is not set in environment variables.');

const model = new GoogleGenerativeAI(apiKey).getGenerativeModel({ model: 'gemini-2.5-flash' });

async function generate(prompt: string, errorLabel: string): Promise<string> {
  try {
    return (await model.generateContent(prompt)).response.text().trim();
  } catch (err) {
    return `(שגיאה ${errorLabel}: ${(err as Error).message})`;
  }
}

async function summarizeSource(sourceName: string, sourceItems: NewsItem[]): Promise<SourceSummary> {
  const limited = sourceItems.slice(0, MAX_ITEMS_PER_SOURCE);
  const text = limited
    .map(i => `• ${i.title}\n  ${i.content.slice(0, MAX_CONTENT_CHARS)}`)
    .join('\n\n');

  const prompt = `You are an AI news editor. Summarize the following ${sourceName} articles from the last 24 hours into 3-5 bullet points in Hebrew. Be concise and informative.\n\nArticles:\n${text}\n\nWrite in Hebrew using bullet points (•). No title — just the bullets.`;

  const summary = await generate(prompt, `בסיכום ${sourceName}`);
  return { sourceName, items: limited, summary };
}

export async function buildDailyReport(items: NewsItem[]): Promise<DailyReport> {
  const grouped = new Map<string, NewsItem[]>();
  for (const item of items) {
    const bucket = grouped.get(item.source) ?? [];
    bucket.push(item);
    grouped.set(item.source, bucket);
  }

  const sources: SourceSummary[] = [];
  for (const [name, groupItems] of grouped.entries()) {
    sources.push(await summarizeSource(name, groupItems));
  }

  const headlines = items.slice(0, 20).map(i => `• ${i.title}`).join('\n');
  const overallPrompt = `You are an AI news editor. Based on these AI news headlines, write a short overall summary in Hebrew (4-6 sentences) covering the main themes.\n\nHeadlines:\n${headlines}\n\nWrite in clear, engaging Hebrew paragraphs (no bullet points).`;

  const overallSummary = await generate(overallPrompt, 'בסיכום הכולל');

  return { date: new Date(), overallSummary, sources };
}
