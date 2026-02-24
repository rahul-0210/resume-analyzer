import { readFile } from "node:fs/promises";
import { PDFParse } from "pdf-parse";

const extractText = async (filePath) => {
  const buffer = await readFile(filePath);
  const parser = new PDFParse({ data: buffer });
  const data = await parser.getText();
  return data.text;
};

export default extractText;
