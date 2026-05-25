import {
  Document, Packer, Paragraph, TextRun, HeadingLevel,
  AlignmentType, BorderStyle, Table, TableRow, TableCell,
  WidthType, ShadingType, ExternalHyperlink,
} from 'docx';
import { DailyReport } from './types';

const BLUE = '1F4E79';
const LIGHT_BLUE = 'DEEAF1';
const GRAY = '595959';

function dateStr(d: Date): string {
  return d.toLocaleDateString('he-IL', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function rtlRun(opts: ConstructorParameters<typeof TextRun>[0]): TextRun {
  return new TextRun({ rightToLeft: true, ...(typeof opts === 'string' ? { text: opts } : opts) });
}

function heading1(text: string): Paragraph {
  return new Paragraph({
    text,
    heading: HeadingLevel.HEADING_1,
    alignment: AlignmentType.CENTER,
    bidirectional: true,
    run: { color: BLUE, bold: true, size: 36, rightToLeft: true },
  });
}

function bodyPara(text: string): Paragraph {
  return new Paragraph({
    children: [rtlRun({ text, color: GRAY, size: 22 })],
    spacing: { after: 80 },
    alignment: AlignmentType.RIGHT,
    bidirectional: true,
  });
}

function bulletPara(text: string): Paragraph {
  return new Paragraph({
    children: [rtlRun({ text: `• ${text.replace(/^[•\-]\s*/, '')}`, color: GRAY, size: 22 })],
    spacing: { after: 60 },
    alignment: AlignmentType.RIGHT,
    bidirectional: true,
    indent: { right: 360 },
  });
}

function divider(): Paragraph {
  return new Paragraph({
    text: '',
    border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: 'CCCCCC' } },
    spacing: { before: 200, after: 200 },
  });
}

function sourceHeader(name: string): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            children: [
              new Paragraph({
                children: [rtlRun({ text: name, bold: true, color: 'FFFFFF', size: 24 })],
                alignment: AlignmentType.RIGHT,
                bidirectional: true,
              }),
            ],
            shading: { type: ShadingType.SOLID, color: BLUE },
          }),
        ],
      }),
    ],
  });
}

export async function buildWordDoc(report: DailyReport): Promise<Buffer> {
  const children: (Paragraph | Table)[] = [];

  // Title
  children.push(
    heading1(`סיכום חדשות AI — ${dateStr(report.date)}`),
    new Paragraph({ text: '', spacing: { after: 200 } }),
  );

  // Overall summary box
  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            new TableCell({
              shading: { type: ShadingType.SOLID, color: LIGHT_BLUE },
              children: [
                new Paragraph({
                  children: [rtlRun({ text: 'סיכום יומי', bold: true, color: BLUE, size: 26 })],
                  alignment: AlignmentType.RIGHT,
                  bidirectional: true,
                  spacing: { after: 80 },
                }),
                ...report.overallSummary.split('\n').filter(l => l.trim()).map(bodyPara),
              ],
            }),
          ],
        }),
      ],
    }),
    new Paragraph({ text: '', spacing: { after: 300 } }),
  );

  // Per-source sections
  for (const src of report.sources) {
    if (!src.summary && src.items.length === 0) continue;

    children.push(sourceHeader(src.sourceName));

    const lines = src.summary.split('\n').filter(l => l.trim());
    for (const line of lines) {
      children.push(
        line.startsWith('•') || line.startsWith('-')
          ? bulletPara(line)
          : bodyPara(line),
      );
    }

    // Top 3 links
    const linkItems = src.items.slice(0, 3);
    if (linkItems.length > 0) {
      children.push(
        new Paragraph({
          children: [rtlRun({ text: 'קישורים:', bold: true, color: BLUE, size: 20 })],
          spacing: { before: 120, after: 60 },
          alignment: AlignmentType.RIGHT,
          bidirectional: true,
        }),
      );
      for (const item of linkItems) {
        children.push(
          new Paragraph({
            children: [
              new ExternalHyperlink({
                link: item.url,
                children: [
                  new TextRun({ text: `• ${item.title}`, color: '1155CC', size: 20, underline: {}, rightToLeft: true }),
                ],
              }),
            ],
            spacing: { after: 40 },
            alignment: AlignmentType.RIGHT,
            bidirectional: true,
          }),
        );
      }
    }

    children.push(divider());
  }

  const doc = new Document({
    sections: [{ children }],
  });

  return Buffer.from(await Packer.toBuffer(doc));
}
