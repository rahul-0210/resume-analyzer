import PDFDocument from "pdfkit";
import fs from "fs";

const generatePDF = (text, outputPath) => {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(outputPath);

    doc.pipe(stream);

    doc.fontSize(11).text(text, {
      align: "left",
      lineGap: 4,
    });

    doc.end();

    stream.on("finish", () => {
      resolve(outputPath);
    });
  });
};

export default generatePDF;
