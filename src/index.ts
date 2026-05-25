import 'dotenv/config';
import { fetchAllNews } from './fetchers';
import { buildDailyReport } from './summarizer';
import { buildWordDoc } from './formatter';
import { sendReport } from './mailer';

async function main() {
  console.log('=== AI News Reporter starting ===');

  const items = await fetchAllNews();

  if (items.length === 0) {
    console.log('No news items found. Exiting.');
    return;
  }

  console.log('Building report with Gemini...');
  const report = await buildDailyReport(items);

  console.log('Creating Word document...');
  const docBuffer = await buildWordDoc(report);

  console.log('Sending email...');
  await sendReport(docBuffer, report);

  console.log('=== Done! ===');
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
