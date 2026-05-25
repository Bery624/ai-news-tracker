# Graph Report - .  (2026-05-23)

## Corpus Check
- Corpus is ~2,729 words - fits in a single context window. You may not need a graph.

## Summary
- 61 nodes · 131 edges · 6 communities (5 shown, 1 thin omitted)
- Extraction: 95% EXTRACTED · 5% INFERRED · 0% AMBIGUOUS · INFERRED: 7 edges (avg confidence: 0.94)
- Token cost: 0 input · 34,101 output

## Community Hubs (Navigation)
- [[_COMMUNITY_Entry Point & Email|Entry Point & Email]]
- [[_COMMUNITY_News Fetching Pipeline|News Fetching Pipeline]]
- [[_COMMUNITY_Config & Sources|Config & Sources]]
- [[_COMMUNITY_GCP Architecture Concepts|GCP Architecture Concepts]]
- [[_COMMUNITY_Word Document Formatter|Word Document Formatter]]
- [[_COMMUNITY_Reddit Fetcher|Reddit Fetcher]]

## God Nodes (most connected - your core abstractions)
1. `NewsItem` - 12 edges
2. `buildWordDoc()` - 11 edges
3. `DailyReport` - 8 edges
4. `fetchRss` - 8 edges
5. `main()` - 7 edges
6. `summarizeSource()` - 7 edges
7. `AI News Pipeline` - 7 edges
8. `rtlRun()` - 6 edges
9. `buildDailyReport()` - 6 edges
10. `MAX_CONTENT_CHARS` - 6 edges

## Surprising Connections (you probably didn't know these)
- `Cloud Scheduler` --conceptually_related_to--> `AI News Pipeline`  [INFERRED]
  GCP_DEPLOYMENT_GUIDE_HE.md → src/index.ts
- `GCP Cloud Run Deployment` --conceptually_related_to--> `AI News Pipeline`  [INFERRED]
  GCP_DEPLOYMENT_GUIDE_HE.md → src/index.ts
- `Context Checkpoint` --references--> `AI News Pipeline`  [EXTRACTED]
  context_checkpoint.md → src/index.ts
- `main()` --implements--> `AI News Pipeline`  [INFERRED]
  index.ts → src/index.ts
- `Gemini-Claude Collaboration Board` --references--> `Gemini LLM Integration`  [EXTRACTED]
  GEMINI_TO_CLAUDE.md → src/summarizer.ts

## Hyperedges (group relationships)
- **News Fetching Pipeline** — src_fetchers_index_fetchallnews, src_fetchers_rss_fetchrss, src_fetchers_reddit_fetchreddit, src_fetchers_youtube_fetchyoutube [EXTRACTED 1.00]
- **Core Data Types** — src_types_newsitem, src_types_sourcesummary, src_types_dailyreport [EXTRACTED 1.00]
- **Configuration Constants** — src_config_since_hours, src_config_max_content_chars, src_config_max_items_per_source [EXTRACTED 1.00]
- **Word Document Helpers** — src_formatter_rtlrun, src_formatter_heading1, src_formatter_bodypara, src_formatter_bulletpara, src_formatter_sourceheader [EXTRACTED 1.00]
- **End-to-End AI News Pipeline** — src_index_main, src_fetchers_index_fetchallnews, src_summarizer_builddailyreport, src_formatter_buildworddoc, src_mailer_sendreport [EXTRACTED 1.00]
- **GCP Deployment Architecture** — concept_gcp_deployment, concept_cloud_scheduler, concept_ai_news_pipeline [INFERRED 0.95]

## Communities (6 total, 1 thin omitted)

### Community 0 - "Entry Point & Email"
Cohesion: 0.32
Nodes (10): MAX_ITEMS_PER_SOURCE, main(), sendReport(), buildDailyReport(), gemini-2.5-flash model, generate(), model, summarizeSource() (+2 more)

### Community 1 - "News Fetching Pipeline"
Cohesion: 0.29
Nodes (9): fetchAllNews(), RSS_SOURCES, fetchReddit(), fetchRss(), isRecent(), parser, stripHtml(), CHANNELS (+1 more)

### Community 2 - "Config & Sources"
Cohesion: 0.26
Nodes (12): MAX_CONTENT_CHARS, SINCE_HOURS, fetchAllNews, RSS_SOURCES, fetchReddit, fetchSubreddit, fetchRss, isRecent (+4 more)

### Community 3 - "GCP Architecture Concepts"
Cohesion: 0.28
Nodes (9): AI News Pipeline, Cloud Scheduler, GCP Cloud Run Deployment, Gemini LLM Integration, Gmail Email Delivery, Word Document Output, Context Checkpoint, GCP Deployment Guide (Hebrew) (+1 more)

### Community 4 - "Word Document Formatter"
Cohesion: 0.53
Nodes (8): bodyPara(), buildWordDoc(), bulletPara(), dateStr(), divider(), heading1(), rtlRun(), sourceHeader()

## Knowledge Gaps
- **15 isolated node(s):** `model`, `RSS_SOURCES`, `SUBREDDITS`, `RedditPost`, `parser` (+10 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `main()` connect `Entry Point & Email` to `News Fetching Pipeline`, `Config & Sources`, `GCP Architecture Concepts`, `Word Document Formatter`?**
  _High betweenness centrality (0.307) - this node is a cross-community bridge._
- **Why does `AI News Pipeline` connect `GCP Architecture Concepts` to `Entry Point & Email`?**
  _High betweenness centrality (0.247) - this node is a cross-community bridge._
- **Why does `NewsItem` connect `Config & Sources` to `Entry Point & Email`, `News Fetching Pipeline`, `Reddit Fetcher`?**
  _High betweenness centrality (0.175) - this node is a cross-community bridge._
- **What connects `model`, `RSS_SOURCES`, `SUBREDDITS` to the rest of the system?**
  _15 weakly-connected nodes found - possible documentation gaps or missing edges._