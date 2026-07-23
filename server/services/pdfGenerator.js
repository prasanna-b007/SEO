const PDFDocument = require('pdfkit');

function generatePdf(report, res) {
  const doc = new PDFDocument({ margin: 50 });

  // Pipe the PDF directly to the response
  doc.pipe(res);

  // Helper for drawing lines
  const drawLine = (yPos) => {
    doc.strokeColor('#cccccc')
       .lineWidth(1)
       .moveTo(50, yPos)
       .lineTo(550, yPos)
       .stroke();
  };

  // HEADER
  doc.fontSize(24).font('Helvetica-Bold').text('SEO ANALYSIS REPORT', { align: 'center' });
  doc.moveDown();
  drawLine(doc.y);
  doc.moveDown();

  // OVERVIEW
  const score = report.summary?.totalScore || 0;
  let grade = 'Needs Work';
  if (score >= 90) grade = 'Excellent';
  else if (score >= 70) grade = 'Good';

  doc.fontSize(16).font('Helvetica-Bold').text('Website Overview');
  doc.fontSize(12).font('Helvetica')
     .text(`URL: ${report.website?.url || 'N/A'}`)
     .text(`Domain: ${report.website?.domain || 'N/A'}`)
     .text(`Title: ${report.website?.title || 'N/A'}`)
     .text(`SEO Score: ${score}/100`)
     .text(`Grade: ${grade}`);
  doc.moveDown();
  drawLine(doc.y);
  doc.moveDown();

  // ANALYSIS
  doc.fontSize(16).font('Helvetica-Bold').text('Detailed Analysis');
  doc.moveDown(0.5);

  if (report.analysis) {
    Object.entries(report.analysis).forEach(([key, data]) => {
      const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
      doc.fontSize(14).font('Helvetica-Bold').text(formattedKey);
      doc.fontSize(12).font('Helvetica')
         .text(`Status: ${data.status || 'N/A'}`)
         .text(`Score: ${data.score || 0}/${data.maxScore || 0}`);
      
      if (data.issues && data.issues.length > 0) {
        doc.fillColor('red').text(`Issues: ${data.issues.length} found`);
        doc.fillColor('black');
      }
      doc.moveDown(0.5);
    });
  }
  drawLine(doc.y);
  doc.moveDown();

  // RECOMMENDATIONS
  doc.fontSize(16).font('Helvetica-Bold').text('Recommendations');
  doc.moveDown(0.5);

  if (report.recommendations && report.recommendations.length > 0) {
    report.recommendations.forEach((rec, idx) => {
      doc.fontSize(12).font('Helvetica-Bold').text(`${idx + 1}. [${rec.priority || 'LOW'}] ${rec.title || rec.message || rec.recommendation}`);
      if (rec.description) {
        doc.font('Helvetica').text(rec.description);
      }
      doc.moveDown(0.5);
    });
  } else {
    doc.fontSize(12).font('Helvetica').text('No significant issues found. Great job!');
  }
  doc.moveDown();
  drawLine(doc.y);
  doc.moveDown();

  // FOOTER
  const dateStr = report.metadata?.generatedAt || report.generatedAt 
    ? new Date(report.metadata?.generatedAt || report.generatedAt).toLocaleString() 
    : new Date().toLocaleString();

  doc.fontSize(10).font('Helvetica-Oblique').text(`Report Generated: ${dateStr}`, { align: 'center' });

  // Finalize PDF file
  doc.end();
}

module.exports = { generatePdf };
