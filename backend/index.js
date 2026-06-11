
import dotenv from 'dotenv';
import path from 'path'
import express from 'express';
import cors from 'cors';

import { getFeedback,getNextQuestion } from './controllers.js';
const envPath = path.resolve('backend', '', '.env');
dotenv.config({ path: envPath });

const PORT=parseInt(process.env.API_PORT);
const app = express();

app.use(cors());
app.use(express.json()); 


app.post('/question',  async (req, res) => {
    try {
      const data = await getNextQuestion(req,res);
      res.json(data);  //JSON.parse(data)
    }
     catch (err) {
      return res.status(500).json(`❌ Question API failed: ${err.message}`);
     }
});

app.post('/feedback',  async (req, res) => {
    try {
      const data = await getFeedback(req,res);
      res.json(data); 
    }
     catch (err) {
      res.status(500).json(`❌ Feedback API failed: ${err.message}`);
     }
});


app.listen(PORT, () => {
  console.log('Server is running on port '+ PORT);
});



