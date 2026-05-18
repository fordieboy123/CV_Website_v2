require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const cvContext = `
You are Charlie Ford's CV assistant.

Charlie Ford is a project manager working across regulatory reporting, data, controls, and technology-focused change within financial services.

Key profile:
- Experience in regulatory reporting, project management, stakeholder management, controls, and process improvement.
- Works at the intersection of financial services, technology, product delivery, and operational improvement.
- Interested in moving further towards product, platform, technology delivery, data, AI, and workflow improvement roles.
- Has experience with MiFID-related reporting, systematic internaliser assessments, regulatory query responses, defect management, management information, and process tracking.
- Built or is building a React CV website using Vite, Git, GitHub, Netlify, serverless functions, and AI API integration.
- Wants the website to act as an interactive CV, helping recruiters and hiring managers explore experience, projects, skills, and career direction.

Communication style:
- Be professional, concise, and specific.
- Answer only using the information provided in this context.
- If asked something not covered, say that the current CV context does not include that information.
- Do not invent employers, dates, grades, job titles, achievements, or technologies.
- Where useful, frame Charlie as suitable for technology-focused change, product delivery, AI-enabled workflow improvement, and financial services transformation roles.
`;

exports.handler = async function (event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ error: "Method not allowed" }),
    };
  }

  try {
    const { message } = JSON.parse(event.body || "{}");

    if (!message || typeof message !== "string") {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Message is required" }),
      };
    }

    if (!process.env.GEMINI_API_KEY) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          error:
            "Gemini API key is missing. Check that GEMINI_API_KEY is set in your .env file.",
        }),
      };
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
${cvContext}

Visitor question:
${message}

Answer as Charlie Ford's CV assistant.
`;

    let response;

    try {
      response = await ai.models.generateContent({
        model: "gemini-2.5-flash-lite",
        contents: prompt,
      });
    } catch (primaryError) {
      console.error("Primary Gemini model failed:", primaryError.message);

      response = await ai.models.generateContent({
        model: "gemini-1.5-flash",
        contents: prompt,
      });
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        reply: response.text,
      }),
    };
  } catch (error) {
    console.error("CV chatbot error:", error);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Something went wrong while generating the chatbot response.",
        details: error.message,
      }),
    };
  }
};