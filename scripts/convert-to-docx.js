const fs = require('fs');
const path = require('path');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, Table, TableRow, TableCell, WidthType, AlignmentType, BorderStyle, ShadingType, PageBreak } = require('docx');

async function convert() {
  const args = process.argv.slice(2);
  const mdFile = args[0] || 'LAMPIRAN-SQUALY.md';
  const mdPath = path.join(__dirname, '..', 'docs', mdFile);
  const docxFile = mdFile.replace('.md', '.docx');
  const docxPath = path.join(__dirname, '..', 'docs', docxFile);

  console.log(`Reading ${mdFile}...`);
  const markdown = fs.readFileSync(mdPath, 'utf-8');

  console.log('Parsing markdown...');
  const paragraphs = parseMarkdownToDocx(markdown);

  console.log('Creating Word document...');
  const doc = new Document({
    sections: [{
      properties: {
        page: {
          margin: {
            top: 1440,
            right: 1440,
            bottom: 1440,
            left: 1440,
          },
        },
      },
      children: paragraphs,
    }],
    styles: {
      paragraphStyles: [
        {
          id: "Normal",
          name: "Normal",
          run: {
            font: "Times New Roman",
            size: 24,
          },
          paragraph: {
            spacing: { after: 200, line: 276 },
            alignment: AlignmentType.JUSTIFIED,
          },
        },
        {
          id: "Heading1",
          name: "Heading 1",
          run: {
            font: "Times New Roman",
            size: 28,
            bold: true,
            color: "000000",
          },
          paragraph: {
            spacing: { before: 400, after: 200 },
            alignment: AlignmentType.LEFT,
          },
        },
        {
          id: "Heading2",
          name: "Heading 2",
          run: {
            font: "Times New Roman",
            size: 26,
            bold: true,
            color: "000000",
          },
          paragraph: {
            spacing: { before: 300, after: 150 },
            alignment: AlignmentType.LEFT,
          },
        },
        {
          id: "Heading3",
          name: "Heading 3",
          run: {
            font: "Times New Roman",
            size: 24,
            bold: true,
            color: "000000",
          },
          paragraph: {
            spacing: { before: 200, after: 100 },
            alignment: AlignmentType.LEFT,
          },
        },
      ],
    },
  });

  console.log('Saving Word document...');
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(docxPath, buffer);

  console.log(`\n========================================`);
  console.log(`SUCCESS: Document created successfully!`);
  console.log(`========================================`);
  console.log(`File: ${docxPath}`);
  console.log(`Size: ${(buffer.length / 1024).toFixed(2)} KB`);
}

function parseMarkdownToDocx(markdown) {
  const lines = markdown.split('\n');
  const paragraphs = [];
  let inTable = false;
  let tableRows = [];
  let inCodeBlock = false;
  let codeContent = [];
  let listItems = [];
  let listType = null;
  let tableCount = 0;

  const flushList = () => {
    if (listItems.length > 0) {
      listItems.forEach(item => {
        paragraphs.push(new Paragraph({
          children: [
            new TextRun({
              text: item,
              font: "Times New Roman",
              size: 24,
            }),
          ],
          bullet: { level: 0 },
          spacing: { after: 100, line: 276 },
        }));
      });
      listItems = [];
    }
    listType = null;
  };

  const createTable = (headerCells, dataRows) => {
    return new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: headerCells.map(cell => new TableCell({
            children: [new Paragraph({
              children: [new TextRun({ text: cell, bold: true, font: "Times New Roman", size: 20 })],
              alignment: AlignmentType.CENTER,
            })],
            shading: { type: ShadingType.CLEAR, fill: "E0E0E0" },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
              left: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
              right: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
            },
          })),
        }),
        ...dataRows.map((row, rowIndex) => new TableRow({
          children: row.map(cell => new TableCell({
            children: [new Paragraph({
              children: [new TextRun({ text: cell, font: "Times New Roman", size: 20 })],
              alignment: AlignmentType.LEFT,
            })],
            shading: { type: ShadingType.CLEAR, fill: rowIndex % 2 === 0 ? "FFFFFF" : "F5F5F5" },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
              bottom: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
              left: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
              right: { style: BorderStyle.SINGLE, size: 1, color: "000000" },
            },
          })),
        })),
      ],
    });
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmedLine = line.trim();

    // Code block
    if (trimmedLine.startsWith('```')) {
      if (!inCodeBlock) {
        flushList();
        inCodeBlock = true;
        codeContent = [];
      } else {
        inCodeBlock = false;
        paragraphs.push(new Paragraph({
          children: [
            new TextRun({
              text: codeContent.join('\n'),
              font: "Courier New",
              size: 18,
            }),
          ],
          spacing: { after: 200 },
          indent: { left: 720 },
        }));
      }
      continue;
    }

    if (inCodeBlock) {
      codeContent.push(trimmedLine);
      continue;
    }

    // Horizontal rule
    if (trimmedLine === '---' || trimmedLine === '***' || trimmedLine === '___') {
      flushList();
      paragraphs.push(new Paragraph({
        children: [],
        border: {
          bottom: { color: "000000", space: 1, style: BorderStyle.SINGLE, size: 6 },
        },
        spacing: { before: 200, after: 200 },
      }));
      continue;
    }

    // Table handling
    if (trimmedLine.startsWith('|')) {
      if (!inTable) {
        inTable = true;
        tableRows = [];
      }
      if (!trimmedLine.includes('---')) {
        tableRows.push(trimmedLine);
      }
      continue;
    } else if (inTable) {
      flushList();
      if (tableRows.length > 0) {
        const headerCells = tableRows[0].split('|').filter(c => c.trim()).map(c => c.trim());
        const dataRows = tableRows.slice(1).map(row =>
          row.split('|').filter(c => c.trim()).map(c => c.trim())
        );

        paragraphs.push(createTable(headerCells, dataRows));
        paragraphs.push(new Paragraph({ children: [], spacing: { after: 200 } }));
      }
      tableRows = [];
      inTable = false;
      continue;
    }

    // Headers
    if (trimmedLine.startsWith('# ') && !trimmedLine.startsWith('## ')) {
      flushList();
      paragraphs.push(new Paragraph({
        children: [
          new TextRun({
            text: trimmedLine.substring(2).toUpperCase(),
            bold: true,
            font: "Times New Roman",
            size: 32,
          }),
        ],
        heading: HeadingLevel.HEADING_1,
        spacing: { before: 400, after: 200 },
        alignment: AlignmentType.CENTER,
      }));
      continue;
    }

    if (trimmedLine.startsWith('## ')) {
      flushList();
      paragraphs.push(new Paragraph({
        children: [
          new TextRun({
            text: trimmedLine.substring(3),
            bold: true,
            font: "Times New Roman",
            size: 28,
          }),
        ],
        heading: HeadingLevel.HEADING_2,
        spacing: { before: 300, after: 150 },
      }));
      continue;
    }

    if (trimmedLine.startsWith('### ')) {
      flushList();
      paragraphs.push(new Paragraph({
        children: [
          new TextRun({
            text: trimmedLine.substring(4),
            bold: true,
            font: "Times New Roman",
            size: 26,
          }),
        ],
        heading: HeadingLevel.HEADING_3,
        spacing: { before: 200, after: 100 },
      }));
      continue;
    }

    // Remove markdown formatting
    let processedLine = trimmedLine
      .replace(/\*\*\*(.*?)\*\*\*/g, '$1')
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/\*(.*?)\*/g, '$1')
      .replace(/`(.*?)`/g, '$1');

    // List items
    if (trimmedLine.startsWith('- ') || trimmedLine.startsWith('* ')) {
      const item = trimmedLine.substring(2).replace(/\*\*(.*?)\*\*/g, '$1');
      if (listType === null) listType = 'bullet';
      listItems.push(item);
      continue;
    }

    if (trimmedLine.match(/^\d+\. /)) {
      const item = trimmedLine.replace(/^\d+\. /, '').replace(/\*\*(.*?)\*\*/g, '$1');
      if (listType === null) listType = 'number';
      listItems.push(item);
      continue;
    }

    // Empty line
    if (trimmedLine === '') {
      flushList();
      continue;
    }

    // Regular paragraph
    flushList();
    paragraphs.push(new Paragraph({
      children: [
        new TextRun({
          text: processedLine,
          font: "Times New Roman",
          size: 24,
        }),
      ],
      spacing: { after: 200, line: 276 },
      alignment: AlignmentType.JUSTIFIED,
    }));
  }

  flushList();
  return paragraphs;
}

convert().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
