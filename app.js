import { ChatMistralAI } from "@langchain/mistralai";
import 'dotenv/config'
import { embeddings,index } from "./embed.js";


// Initialize the model
const model = new ChatMistralAI({
  model: "mistral-large-latest",
  apiKey: process.env.MISTRAL_API_KEY,
});

// Invoke the model
const queryEmbedding = await embeddings.embedQuery("what is name of hotel");


const result = await index.query({
    vector: queryEmbedding,
    topK: 2,
    includeMetadata: true
})


const answer = await model.invoke(`
Answer based on context:
and answer it to a user like format you are are chatbox,dont add anything out of context

${result.matches.map(r => r.metadata.text).join("\n")}

Question: is it restraunt or cafe
`);

console.log(answer.text);