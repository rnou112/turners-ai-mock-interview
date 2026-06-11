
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
      if(!req.body || Object.keys(req.body).length === 0){
        return res.status(400).json({ error: 'Provide valid input data' });
      }

      const data = await getNextQuestion(req);
      return res.json(data); 
    }
    catch (err) {
        return res.status(500).json(`❌ Question API failed: ${err.message}`);
     }
});

app.post('/feedback',  async (req,res) => {
    try {
      if(!req.body || Object.keys(req.body).length === 0){
        return res.status(400).json({ error: 'Provide valid input data' });
      }

      const data = await getFeedback(req);
      return res.json(data); 
    }
     catch (err) {
        return res.status(500).json(`❌ Feedback API failed: ${err.message}`);
     }
});


app.listen(PORT, () => {
  console.log('Server is running on port '+ PORT);
});



