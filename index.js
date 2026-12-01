import {GoogleGenAI} from "@google/genai";
import dotenv from "dotenv";
import readline from 'node:readline/promises';

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
});

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("====================================");
console.log("         MY AI CHATBOT              ");
console.log("====================================");
console.log("        Type exit to stop.\n        ");

async function chat() { 

while(true){

    const question = await rl.question("Enter a topic:");
if(question.toLowerCase() === "exit") {
    console.log("Bot: Goodbye!");
    break;
}
const interaction = await ai.interactions.create({
    model: "gemini-3.1-flash-lite",
    input: "Create five multiple-choice questions from the topic: ${question}. Give four options (A, B, C, D) for each question.Also provide the correct answer for each question."
});

console.log("Bot: " ,interaction.output_text);
console.log();
}
rl.close();
}
chat();