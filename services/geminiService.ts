import { GoogleGenAI } from "@google/genai";

// Fix: Per coding guidelines, the API key must be sourced directly from
// process.env.API_KEY and not have fallbacks or warnings. The `!` asserts
// that the key is present, as per the guideline to assume it's configured.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });

export const summarizeDocument = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert legal assistant in South Africa. Summarize the following legal document in simple, plain English that anyone can understand. Focus on the key obligations, rights, and potential risks for the parties involved. Use clear headings and bullet points. Document:\n\n${text}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing document:", error);
    // Fix: Updated error message to not mention API key configuration.
    return "Sorry, an error occurred while summarizing the document. Please try again.";
  }
};

export const detectFraud = async (text: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: `You are a forensic legal analyst specializing in South African law. Analyze the following document for any suspicious clauses, potential forgeries, signs of fraud, or unusually unfair terms. Provide a detailed report. If no issues are found, state that clearly. Document:\n\n${text}`,
    });
    return response.text;
  } catch (error) {
    console.error("Error detecting fraud:", error);
    // Fix: Updated error message to not mention API key configuration.
    return "Sorry, an error occurred during the fraud detection process. Please try again.";
  }
};

export const generateWill = async (details: Record<string, string>): Promise<string> => {
    const prompt = `
      You are a legal expert specializing in South African estate law. Based on the following details, generate a legally sound and valid Last Will and Testament. Ensure it is clear, concise, and follows all necessary legal formalisms for South Africa.
      
      Full Name: ${details.fullName}
      ID Number: ${details.idNumber}
      Address: ${details.address}
      
      Executor of the Estate: ${details.executorName}
      Executor's ID Number: ${details.executorId}

      Beneficiaries and Bequests:
      ${details.bequests}

      Residual Estate Clause: "I bequeath the residue of my estate to ${details.residueBeneficiary}."
      
      Make sure to include standard clauses for signatures, witnesses, and a declaration that this revokes all previous wills. Format the output as a formal document.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error generating will:", error);
        // Fix: Updated error message to not mention API key configuration.
        return "Sorry, an error occurred while generating the will. Please try again.";
    }
};


export const getSassaInfo = async (query: string): Promise<string> => {
    const prompt = `
      You are a helpful assistant and expert on SASSA (South African Social Security Agency) loans and grants. A user has the following question: "${query}". 
      Provide a clear, accurate, and easy-to-understand answer regarding SASSA eligibility, application processes, or repayment terms.
    `;
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error getting SASSA info:", error);
        // Fix: Updated error message to not mention API key configuration.
        return "Sorry, an error occurred while retrieving SASSA information. Please try again.";
    }
};
