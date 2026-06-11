import { GoogleGenerativeAI } from "@google/generative-ai";


export async function getNextQuestion2(req,res) {
    try{
        /*if (!req.body || Object.keys(req.body).length === 0){
            return res.status(400).json({ error: 'Provide valid input data' });
        }
        const {current_role, next_role,skills, interview_progress} = req.body;*/
    
        
       const current_role="123"
       const next_role= "role"
       const skills="sajdhskds"
       const interview_progress ="sakjklsd"

        const promptText=`You are conducting an interview for the role of ${next_role}. 
            For this interview, candidate will be asked a series of questions.
            Candidate's current role is ${current_role}, and candidate's current skills include ${skills}
            The current interview progress is provided below, alongwith the sequence in which questions were asked
            ${interview_progress}
            You job is to provide the next question for the interview based on 
            candidate's current profile, the position he is being interviewed for,
            and the interview progress provided to you.
            Only provide the text for question, do not add any extra detail`
        
        const message = 'I am next question';

        //const message=await getAIResponse(promptText)
        const response = {'next_message': message};
        res.status(200).json(response);
    } 
    catch (err) {
        console.error(`❌ Getting next question failed: ${err.message}`);
    }
}

export async function getNextQuestion(req) {
    try{
        const {current_role, next_role,skills, interview_progress} = req.body;

        const promptText=`You are conducting an interview for the role of ${next_role}. 
            For this interview, candidate will be asked a series of questions.
            Candidate's current role is ${current_role}, and candidate's current skills include ${skills}
            The current interview progress is provided below, alongwith the sequence in which questions were asked
            ${interview_progress}
            You job is to provide the next question for the interview based on 
            candidate's current profile, the position he is being interviewed for,
            and the interview progress provided to you.
            Only provide the text for question, do not add any extra detail.`
        
        //const message = 'I am next question';
        const message=await getAIResponse(promptText)

        const response = {next_message: message};
        return response
    } 
    catch (err) {
        console.error(`❌ Getting next question failed: ${err.message}`);
    }
}


export async function getFeedback2(req,res) {
    try{
        if (!req.body || Object.keys(req.body).length === 0){
            return res.status(400).json({ error: 'Provide valid input data' });
        }

        const {current_role, next_role,skills, interview_progress} = req.body;
    
        const promptText=
                `You have just finished conducting a job interview for the role of ${next_role}. 
                For this interview, candidate was asked a series of questions. 
                Candidate's current role is ${current_role}, and candidate's current skills include ${skills}
                The interview progress in the form of array is provided below, which contains questions alongwith their answers.
                ${interview_progress}
                Your job is to provide feedback on this interview, while telling candidate about weaknesses and strengths.
                Only provide the text for feedback, do not add any extra detail or markup`                

        const response = {'feedback': 'I am feedback for your interview'};

        //const feedback=await getAIResponse(promptText) 
        //const response = {'feedback': feedback};
        res.status(200).json(response);
    } 
    catch (err) {
        console.error(`❌ Getting feedback failed: ${err.message}`);
    }
}

export async function getFeedback(req) {
    try{

        const {current_role, next_role,skills, interview_progress} = req.body;
    
        const promptText=
            `You have just finished conducting a job interview for the role of ${next_role}. 
            For this interview, candidate was asked a series of questions. 
            Candidate's current role is ${current_role}, and candidate's current skills include ${skills}
            The interview progress in the form of array is provided below, which contains questions alongwith their answers.
            ${interview_progress}
            Your job is to provide feedback on this interview, while telling candidate about weaknesses and strengths.
            Only provide the text for feedback, do not add any extra detail or markup.
            Limit your feedback to approx 100 words.`                

        //const feedback= 'I am feedback for your interview';
        const feedback=await getAIResponse(promptText) 
        
        const response = {feedback: feedback};
        return response
    } 
    catch (err) {
        console.error(`❌ Getting feedback failed: ${err.message}`);
    }
}


async function getAIResponse(promptText) {
    
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash"});

    try {
        const result = await model.generateContent([
            { 
                text:  promptText
            },
        ]);

        console.log("✅ Google API Result:");
        console.log(result.response.text());

        return result.response.text();
    } catch (err) {
      console.error(`❌ Google API Error: ${err.message}`);
    }
}

