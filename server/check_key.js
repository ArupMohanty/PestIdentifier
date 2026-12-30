// server/check_key.js
const path = require('path');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// Load API key from .env file
const envPath = path.join(__dirname, '.env');
require('dotenv').config({ path: envPath });
const apiKey = process.env.GEMINI_API_KEY;

async function listModels() {
    if (!apiKey) {
        console.error("❌ FATAL: Could not find GEMINI_API_KEY in your .env file.");
        return;
    }

    console.log(`--- Checking models available for the API key ending in "...${apiKey.slice(-4)}" ---`);

    try {
        const genAI = new GoogleGenerativeAI(apiKey);
        // We use the admin service to list models
        const generativeModel = genAI.getGenerativeModel({ model: "gemini-pro" });
        const modelInfo = await generativeModel.listModels();

        let foundVisionModel = false;
        console.log("✅ Successfully fetched models:");
        for (const m of modelInfo) {
            if (m.name.includes('gemini-pro-vision')) {
                console.log(`- ${m.displayName} | ID: ${m.name}`);
                foundVisionModel = true;
            }
        }

        if (foundVisionModel) {
            console.log("\n[✔] SUCCESS: Your API key can see 'gemini-pro-vision'. The problem might be a temporary issue.");
        } else {
            console.log("\n[❌] FAILURE: Your API key CANNOT see 'gemini-pro-vision'. This confirms the issue is with your Google Cloud project's permissions or billing status.");
        }

    } catch (error) {
        console.error("\n!!! FAILED TO LIST MODELS !!!");
        console.error("This confirms that your API key or project is blocked from accessing the service.");
        console.error("Error Details:", error.message);
    }
}

listModels();