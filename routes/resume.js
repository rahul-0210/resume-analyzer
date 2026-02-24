import express from "express";
import multer from "multer";
import extractText from "../utils/extractText.js";
import analyzeResume from "../services/aiService.js";
import optimizeResume from "../services/optimizeService.js";
import generatePDF from "../utils/generatePDF.js";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/analyze", upload.single("resume"), async (req, res) => {
  try {
    const filePath = req.file.path;

    const text = await extractText(filePath);
    const result = await analyzeResume(text);

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Resume analysis failed" });
  }
});

router.post("/optimize", upload.single("resume"), async (req, res) => {
  try {
    const filePath = req.file.path;

    const text = await extractText(filePath);
    const improvedText = await optimizeResume(text);

    const outputPath = `uploads/improved-${Date.now()}.pdf`;

    await generatePDF(improvedText, outputPath);

    res.download(outputPath);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Resume optimization failed" });
  }
});

export default router;
