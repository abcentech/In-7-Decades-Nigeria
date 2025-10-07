
import { GoogleGenAI, Type } from '@google/genai';
import { PortionBlueprint, GroundedResponse, GroundedSource } from '../types';

// Fix: Initialize the GoogleGenAI client according to the guidelines.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generatePortionBlueprint(profession: string): Promise<PortionBlueprint> {
    // Fix: Use ai.models.generateContent with responseSchema for structured JSON output.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Based on the profession "${profession}" in Nigeria, generate a "Portion Blueprint". This should be a list of 3-5 concrete, actionable, and integrity-focused steps this person can take to contribute positively to nation-building within their specific role.`,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    steps: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.STRING
                        },
                        description: "List of 3-5 actionable steps."
                    }
                },
                required: ['steps']
            }
        }
    });

    const jsonString = response.text.trim();
    try {
        const parsed = JSON.parse(jsonString);
        if (parsed.steps && Array.isArray(parsed.steps)) {
            return parsed as PortionBlueprint;
        }
        // Handle cases where Gemini might return valid JSON but not matching the schema
        return { steps: ["The AI returned an unexpected format. Please try again."] };
    } catch (e) {
        console.error("Failed to parse JSON from Gemini:", jsonString, e);
         return { steps: ["The AI could not generate a valid blueprint. Please try a different profession or rephrase your input."] };
    }
}


export async function generateAdvocacyDraft(issue: string, goal: string): Promise<GroundedResponse> {
    // Fix: Use ai.models.generateContent with the googleSearch tool for grounded responses.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Draft a professional advocacy letter addressing the following local issue in Nigeria: "${issue}". The target/goal of the letter is: "${goal}". The letter should be polite, firm, clear, and reference specific problems and potential solutions. Use current information if relevant.`,
        config: {
            tools: [{ googleSearch: {} }],
        }
    });

    // Fix: Correctly extract sources from groundingMetadata.
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundedSource[] = groundingChunks.map((chunk: any) => ({
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || 'Untitled Source',
    })).filter((source: GroundedSource) => source.uri);
    
    return {
        text: response.text,
        sources: sources,
    };
}


export async function analyzeResource(resource: string): Promise<GroundedResponse> {
    // Fix: Use ai.models.generateContent with the googleSearch tool for grounded responses.
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `Provide a brief analysis of the Nigerian resource: "${resource}". Cover its current state, its potential for the nation, and the key threats or challenges it faces. Ground the answer in verifiable data where possible.`,
        config: {
            tools: [{ googleSearch: {} }],
        }
    });
    
    // Fix: Correctly extract sources from groundingMetadata.
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const sources: GroundedSource[] = groundingChunks.map((chunk: any) => ({
        uri: chunk.web?.uri || '',
        title: chunk.web?.title || 'Untitled Source',
    })).filter((source: GroundedSource) => source.uri);

    return {
        text: response.text,
        sources: sources,
    };
}
