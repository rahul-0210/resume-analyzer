import express from "express";
import dotenv from "dotenv";
import analyzeResume from "./services/aiService.js";

dotenv.config();

const app = express();
app.use(express.json());

app.post("/analyze_resume", async (req, res) => {
  try {
    const { resume_text } = req.body;

    if (!resume_text) {
      return res.status(400).json({ error: "resume_text required" });
    }

    const analysis = await analyzeResume(resume_text);

    res.json({
      analysis: analysis,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Analysis failed" });
  }
});

app.listen(3000, () => {
  console.log("Tool server running on port 3000");
});
