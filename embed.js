import fs from "fs";
import {PDFParse} from "pdf-parse";

import 'dotenv/config'
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { MistralAIEmbeddings } from "@langchain/mistralai";
import { Pinecone } from "@pinecone-database/pinecone";

const pinecone = new Pinecone({
  apiKey: process.env.PINECONE_API_KEY,
});
const index = pinecone.Index(process.env.PINECONE_INDEX);

const embeddings = new MistralAIEmbeddings({
  model: "mistral-embed"
});

// async function loadPDF() {
//     const buffer = fs.readFileSync("./delhi_restaurant_rag.pdf");
//   const parser = new PDFParse({data:buffer})
//   const result = await parser.getText();
	
//   return result.text;
// }
// let document= await loadPDF()



// const splitter = new RecursiveCharacterTextSplitter({ chunkSize: 200, chunkOverlap: 50 })
// const texts = await splitter.splitText(document)


// const vectors = await embeddings.embedDocuments(texts);

// // format for pinecone
// const records = vectors.map((vec, i) => ({
//   id: `chunk-${i}`,
//   values: vec,
//   metadata: {
//     text: texts[i]
//   }
// }));
// console.log(records)

// // store
// await index.deleteAll();
// await index.upsert({records:records});

export {embeddings,index}



