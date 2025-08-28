require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
const { Ollama } = require("ollama");
const ollamaClient = new Ollama();

const app = express();
const PORT = 3000;
const url = "mongodb://localhost:27017/";
const dbName = "Project_CRPA";

app.use(express.json());
app.use(cors());

let dbClient;

async function connectDB() {
  if (!dbClient) {
    dbClient = await MongoClient.connect(url);
  }
  return dbClient.db(dbName);
}

async function generateSuggestion(prompt) {
  const response = await ollamaClient.generate({
    model: "mistral",
    prompt: prompt,
  });
  return response;
}

app.get("/api/crime-data", async (req, res) => {
  try {
    const db = await connectDB();
    const crimeData = await db.collection("districtcrime").find().toArray();
    res.json(crimeData);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/api/insight", async (req, res) => {
  try {
    const { districtName } = req.body;
    const db = await connectDB();
    const districtData = await db.collection("districtcrime").findOne({ DISTRICT: districtName });

    if (!districtData) return res.status(404).json({ error: "District not found" });
    const prompt = `
You are an expert crime analyst. Based on the following crime statistics,
write a professional public safety suggestion under 30 words.
Focus on patterns and risks in the data. You're supposed to talk to the user as if you're trying to give a safety tip to them.

Crime Data: ${JSON.stringify(districtData)}
`;

    const suggestion = await generateSuggestion(prompt);

    res.json({ district: districtName, suggestion });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on: http://localhost:${PORT}`);
});
