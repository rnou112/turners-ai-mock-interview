# Mission 3 Readme

This mission requires creating a Mock Job Interview application, to help with Turners Insurance process redesign. The application needs to be implemented using Generative AI, where AI acts as an interviewer. The main requirements include,
-	UI to enter the job title and answer the last question, along with the display of the  interview progress including all questions and their answers.
-	Backend Node API to handle the request from frontend.
-	Generative AI API to produce the next question and feedback at the end of the interview



# Prerequisites
- Node js 22+
- Google Gemini API key


## Setup and Installation

- Frontend  
    &emsp;cd frontend  
    &emsp;npm install
- Backend  
    &emsp;cd backend  
    &emsp;npm install
- Set environment variables
    - VITE_API_HOST     // The API host used in fetch API calls
    - API_PORT          // The API port for running backend APIs
    - GEMINI_API_KEY    // The Google key to make generative API calls


## Run Dev Enviroment

- Frontend  
    &emsp;cd frontend  
    &emsp;npm run dev
- Backend  
    &emsp;cd backend  
    &emsp;npm start
