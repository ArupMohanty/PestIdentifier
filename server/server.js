// ==================================================================
// 1. IMPORTS & INITIAL SETUP
// ==================================================================
const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const multer = require('multer');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const PDFDocument = require('pdfkit'); // Added back for PDF feature
const db = require('./database.js');   // Added back for database feature

// ==================================================================
// 2. CENTRALIZED CONFIGURATION & STARTUP VALIDATION
// ==================================================================
const CONFIG = {
  PORT: process.env.PORT || 4000,
  API_KEY: process.env.GEMINI_API_KEY,
  MODEL_ID: 'gemini-1.5-flash-latest',
  PROMPT: null, // Will be loaded by validateConfiguration
};

function validateConfiguration() {
  console.log("--- Checking Environment Configuration ---");
  let hasError = false;

  // 1. Check for API Key from .env file
  const envPath = path.join(__dirname, '.env');
  const dotenvResult = require('dotenv').config({ path: envPath });

  if (dotenvResult.error) {
    console.error("[❌] FATAL ERROR: Could not find or read the .env file in /server directory.");
    hasError = true;
  } else {
    CONFIG.API_KEY = process.env.GEMINI_API_KEY;
    if (!CONFIG.API_KEY) {
        console.error("[❌] FATAL ERROR: GEMINI_API_KEY is not set in the .env file.");
        hasError = true;
    } else {
        console.log("[✔] GEMINI_API_KEY is configured.");
    }
  }

  // 2. Check for and load the prompt.txt file
  try {
    const promptPath = path.join(__dirname, 'prompt.txt');
    CONFIG.PROMPT = fs.readFileSync(promptPath, 'utf-8');
    console.log("[✔] prompt.txt loaded successfully.");
  } catch (error) {
    console.error("[❌] FATAL ERROR: Could not read 'prompt.txt'.");
    console.error(`    > Please ensure the file exists at: ${path.join(__dirname, 'prompt.txt')}`);
    hasError = true;
  }

  console.log("----------------------------------------");

  if (hasError) {
    process.exit(1); // Stop the server if configuration is invalid
  }
}

// Run validation at startup
validateConfiguration();

// ==================================================================
// 3. SERVICE & APP INITIALIZATION
// ==================================================================

// --- Initialize Google AI Client ---
const genAI = new GoogleGenerativeAI(CONFIG.API_KEY);
const model = genAI.getGenerativeModel({ model: CONFIG.MODEL_ID });

// --- Express App Setup ---
const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024 }, // 15 MB limit
});

// ==================================================================
// 4. API ROUTES
// ==================================================================

// --- Helper function to convert buffer to Generative Part ---
function fileToGenerativePart(buffer, mimeType) {
  return {
    inlineData: {
      data: buffer.toString("base64"),
      mimeType,
    },
  };
}

// --- AI Pest Analysis Endpoint ---
app.post('/api/analyze-pest', upload.single('pestImage'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No image file provided.' });
  }

  try {
    console.log(`Sending request to Google AI API with model ${CONFIG.MODEL_ID}...`);

    const imagePart = fileToGenerativePart(req.file.buffer, req.file.mimetype);
    const promptParts = [CONFIG.PROMPT, imagePart];

    const result = await model.generateContent(promptParts);
    const rawText = result.response.text();

    if (!rawText) {
      console.error("!!! ERROR: AI response was empty.");
      throw new Error('AI returned an empty response.');
    }

    // Robustly find and extract the JSON object from the AI's response
    const startIndex = rawText.indexOf('{');
    const endIndex = rawText.lastIndexOf('}');

    if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
      console.error("!!! ERROR: Could not find a valid JSON object in the AI's response. Raw text was:", rawText);
      throw new Error("AI response did not contain a valid JSON object.");
    }

    const jsonString = rawText.substring(startIndex, endIndex + 1);

    let analysisResult;
    try {
      analysisResult = JSON.parse(jsonString);
    } catch (parseError) {
      console.error("!!! ERROR: Failed to parse JSON from Gemini. Cleaned text was:", jsonString);
      throw new Error('AI returned a response in an invalid format.');
    }

    res.json(analysisResult);

  } catch (error) {
    console.error("!!! FATAL ERROR during Google AI analysis:", error.message);
    res.status(500).json({ error: 'Failed to analyze image. Please check server logs for details.' });
  }
});

// --- Create Booking Endpoint ---
app.post("/api/bookings", (req, res) => {
    const {
        isExistingCustomer, name, email, phone, address,
        contractNumber, premiseNumber,
        pestType, pestLocation, pestCount, propertySize, quote
    } = req.body;

    const sql = `INSERT INTO bookings (
        is_existing_customer, name, email, phone, address,
        contract_number, premise_number,
        pest_type, pest_location, pest_count, property_size, quote
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const params = [
        isExistingCustomer || false, name || null, email || null, phone || null, address || null,
        contractNumber || null, premiseNumber || null,
        pestType, pestLocation, pestCount, propertySize, quote
    ];

    db.run(sql, params, function (err) {
        if (err) {
            console.error("!!! DATABASE INSERT FAILED !!!", err.message);
            return res.status(500).json({ "error": "Could not save the booking.", "details": err.message });
        }
        res.status(201).json({
            "message": "success",
            "data": { id: this.lastID, ...req.body }
        });
    });
});

// --- Generate PDF Quote Endpoint ---
app.get("/api/bookings/:id/pdf", (req, res) => {
    const id = req.params.id;
    const sql = "SELECT * FROM bookings WHERE id = ?";

    db.get(sql, [id], (err, row) => {
        if (err) {
            console.error("Database select error:", err.message);
            return res.status(500).json({ "error": "Error retrieving booking." });
        }
        if (!row) {
            return res.status(404).json({ "error": "Booking not found" });
        }

        try {
            const doc = new PDFDocument({ size: 'A4', margin: 50 });
            res.setHeader('Content-Type', 'application/pdf');
            res.setHeader('Content-Disposition', `attachment; filename=quote_${row.id}.pdf`);
            doc.pipe(res);

            // --- PDF Generation Logic ---
            const leftColX = 50;
            const rightColX = 200;
            let currentY;

            doc.fontSize(20).font('Helvetica-Bold').text('Quote Summary Report', { align: 'center' }).moveDown(2);

            if (row.is_existing_customer) {
                doc.fontSize(14).font('Helvetica-Bold').text('Existing Customer Identification', leftColX);
                doc.lineCap('butt').moveTo(leftColX, doc.y).lineTo(545, doc.y).stroke().moveDown();
                if (row.contract_number) {
                    currentY = doc.y;
                    doc.font('Helvetica-Bold').text('Contract Number:', leftColX, currentY);
                    doc.font('Helvetica').text(row.contract_number, rightColX, currentY).moveDown(1.5);
                    currentY = doc.y;
                    doc.font('Helvetica-Bold').text('Premise Number:', leftColX, currentY);
                    doc.font('Helvetica').text(row.premise_number, rightColX, currentY).moveDown(1.5);
                } else if (row.phone) {
                    currentY = doc.y;
                    doc.fontSize(12).font('Helvetica-Bold').text('Telephone Number:', leftColX, currentY);
                    doc.font('Helvetica').text(row.phone, rightColX, currentY).moveDown(1.5);
                }
            } else {
                doc.fontSize(14).font('Helvetica-Bold').text('Customer Information', leftColX);
                doc.lineCap('butt').moveTo(leftColX, doc.y).lineTo(545, doc.y).stroke().moveDown();
                currentY = doc.y;
                doc.fontSize(12).font('Helvetica-Bold').text('Name:', leftColX, currentY);
                doc.font('Helvetica').text(row.name || 'N/A', rightColX, currentY).moveDown(1.5);
                currentY = doc.y;
                doc.font('Helvetica-Bold').text('Email:', leftColX, currentY);
                doc.font('Helvetica').text(row.email || 'N/A', rightColX, currentY).moveDown(1.5);
                currentY = doc.y;
                doc.font('Helvetica-Bold').text('Phone:', leftColX, currentY);
                doc.font('Helvetica').text(row.phone || 'N/A', rightColX, currentY).moveDown(1.5);
                currentY = doc.y;
                doc.font('Helvetica-Bold').text('Address:', leftColX, currentY);
                doc.font('Helvetica').text(row.address || 'N/A', rightColX, currentY, { width: 345, align: 'left' });
                doc.y = currentY + doc.heightOfString(row.address || 'N/A', { width: 345 });
            }
            doc.moveDown(3);

            doc.fontSize(14).font('Helvetica-Bold').text('Job Details', leftColX);
            doc.lineCap('butt').moveTo(leftColX, doc.y).lineTo(545, doc.y).stroke().moveDown();
            currentY = doc.y;
            doc.fontSize(12).font('Helvetica-Bold').text('Identified Pest:', leftColX, currentY);
            doc.font('Helvetica').text(row.pest_type || 'N/A', rightColX, currentY).moveDown(1.5);
            currentY = doc.y;
            doc.font('Helvetica-Bold').text('Location Found:', leftColX, currentY);
            doc.font('Helvetica').text(row.pest_location || 'N/A', rightColX, currentY).moveDown(1.5);
            currentY = doc.y;
            doc.font('Helvetica-Bold').text('Number Seen:', leftColX, currentY);
            doc.font('Helvetica').text(row.pest_count || 'N/A', rightColX, currentY).moveDown(1.5);
            currentY = doc.y;
            doc.font('Helvetica-Bold').text('Property Size:', leftColX, currentY);
            doc.font('Helvetica').text(row.property_size || 'N/A', rightColX, currentY).moveDown(4);

            const quoteValue = typeof row.quote === 'number' ? `£${row.quote.toFixed(2)}` : 'To be determined';
            const quoteBoxY = doc.y;
            doc.rect(leftColX, quoteBoxY, 495, 50).fillOpacity(0.05).fillAndStroke('grey', '#e63946');
            doc.fillOpacity(1).fill('black');
            doc.fontSize(16).font('Helvetica-Bold').text('Estimated Quote', leftColX + 20, quoteBoxY + 18);
            doc.fontSize(22).font('Helvetica-Bold').fillColor('#e63946').text(quoteValue, leftColX, quoteBoxY + 15, { align: 'right', width: 475 });
            doc.fillColor('black');
            doc.y = quoteBoxY + 70;

            doc.fontSize(10).font('Helvetica-Oblique').text('This is an estimate based on the information provided. A final price will be confirmed upon inspection.', { align: 'center' });
            doc.end();
        } catch (pdfError) {
            console.error("Failed to generate PDF:", pdfError);
            if (!res.headersSent) {
                res.status(500).json({ "error": "An internal error occurred while generating the PDF." });
            }
        }
    });
});


// ==================================================================
// 5. SERVER STARTUP
// ==================================================================

// --- Serve Frontend in Production ---
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'build')));
  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'build', 'index.html'));
  });
}

// --- Start Server ---
app.listen(CONFIG.PORT, () => {
  console.log(`[🚀] Server running on port ${CONFIG.PORT}`);
});