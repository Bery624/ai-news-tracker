export interface NewsItem {
  title: string;
  url: string;
  content: string;
  source: string;
  publishedAt: Date;
}

export interface SourceSummary {
  sourceName: string;
  items: NewsItem[];
  summary: string;
}

export interface DailyReport {
  date: Date;
  overallSummary: string;
  sources: SourceSummary[];
}
