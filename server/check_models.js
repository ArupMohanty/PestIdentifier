// server/check_models.js
const { ModelServiceClient } = require("@google-cloud/aiplatform");

const project = 'pest-scanner-api';
const location = 'us-central1';

// This client is used specifically for administrative tasks like listing models
const client = new ModelServiceClient({
    apiEndpoint: `${location}-aiplatform.googleapis.com`,
});

async function listModels() {
    console.log(`--- Checking for models in project "${project}" in location "${location}" ---`);
    try {
        const [models] = await client.listModels({
            parent: `projects/${project}/locations/${location}`,
        });

        console.log("✅ Found the following models:");
        let foundVisionModel = false;
        for (const model of models) {
            // We only care about the Generative AI models
            if (model.name.includes('gemini')) {
                console.log(`- ${model.displayName} | ID: ${model.name.split('/').pop()}`);
                foundVisionModel = true;
            }
        }
        if (!foundVisionModel) {
             console.log("❌ No Gemini models found. This confirms the API is not fully enabled or provisioned for this project/region.");
        }

    } catch (error) {
        console.error("!!! FAILED TO LIST MODELS !!!");
        console.error("This almost certainly means the Vertex AI API (aiplatform.googleapis.com) is not enabled for this project.");
        console.error("Error details:", error.details);
    }
}

listModels();