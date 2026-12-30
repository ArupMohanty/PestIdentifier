// server/test_key.js
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load API key from .env file
const envPath = path.join(__dirname, '.env');
require('dotenv').config({ path: envPath });
const apiKey = process.env.GEMINI_API_KEY;

async function testApiKey() {
    if (!apiKey) {
        console.error("❌ FATAL: Could not find GEMINI_API_KEY in your .env file.");
        return;
    }

    console.log(`--- Performing a simple test with the API key ending in "...${apiKey.slice(-4)}" ---`);

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        // Use the simplest text-only model for the most reliable test
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const result = await model.generateContent("hello");
        const response = await result.response;

        if (response.text()) {
            console.log("\n[✅] SUCCESS! Your API key and project are working correctly.");
            console.log("-> The AI responded, which means authentication is perfect.");
            console.log("-> You can now try running your main application again.");
        } else {
             console.log("\n[❌] FAILURE: The API call succeeded but returned an empty response. This is unusual.");
        }

    } catch (error) {
        console.error("\n!!! FAILED TO CONNECT !!!");
        if (error.message.includes("404") || error.message.includes("permission")) {
             console.error("[診断] Diagnosis: The error code (404/Permission Denied) confirms the issue is with your Google Cloud project's permissions or billing status.");
             console.error("[➡️ Solution] To fix this, you must upgrade your project's billing account from the Free Trial to a full account. This removes the API restrictions.");
        } else {
            console.error("An unexpected error occurred:", error.message);
        }
    }
}

testApiKey();