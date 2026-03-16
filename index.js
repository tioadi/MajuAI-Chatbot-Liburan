import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const _filename=fileURLToPath(import.meta.url);
const _dirname=path.dirname(_filename);


const app = express();

// Inisialisasi API Key dari .env
const ai = new GoogleGenAI(process.env.GEMINI_API_KEY);

// Gunakan versi stabil
const GEMINI_MODEL = "gemini-2.5-flash";

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(_dirname, 'public')));

const PORT=3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// 1. Endpoint: Generate Text saja
app.post('/api/chat', async (req, res) => {
    const { conversation} = req.body;
    try {
        if(!Array.isArray(conversation)) throw new error('Message must be an array!');        
        
        const contents=conversation.map(({role,text})=>({
            role,
            parts:[{text}]
        }))
           
        const response = await ai.models.generateContent({
            model:GEMINI_MODEL,
            contents,
            config:{
                temperature:0.9,
                //topK:5, //opsional. bisa dihilangkan
                //topP:0.95, //opsional. bisa dihilangkan
                systemInstruction:"Jawab hanya menggunakan bahasa Indonesia, hanya menjawab tentang hal-hal terkait tempat liburan di Indonesia saja",
            },
        });        
        res.status(200).json({ result: response.text });
    } catch (e) {
        // console.error("Error pada generate-text:", e);
        res.status(500).json({ error: e.message });
    }
})