import { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {prepareInterview,delay} from '../../utils/index.js'
import {getNextQuestion,getFeedback} from '../../services/api.js'
import {MAX_QUESTIONS} from '../../constants/index.js'

import Button from '../shared/Button/Button';
import Textbox from '../shared/Textbox/Textbox';
import Spinner from '../shared/Spinner/Spinner.jsx'
import './Chatbox.css'

export default function Chatbox({user, sendFeedbackData}) {
    const [loading,setLoading]=useState(false)
    const [interviewON, setInterViewON]=useState(false);
    const [interviewProgress, setInterviewProgress]=useState([])
    const [currentIndex, setCurrentIndex]=useState(0);  
    const [title, setTitle]=useState("Intermediate full stack developer");
    const [answer, setAnswer]=useState("");

    const onStartClick= ()=>{
        if (title==="") {
            toast.error("Enter a job title", { position: "top-right" });
            return;
        }
        setInterViewON(true);
        setInterviewProgress(prepareInterview(user.FirstName,title));  
    }
    const onTitleChange = (e) => {
        setTitle(e.target.value);
    }
    const onAnswerChange = (e) => {
        setAnswer(e.target.value)
    }
    const submitAnswer = async()=>{
        if (answer==="") {
            toast.error("Enter your answer to the last question", { position: "top-right" });
            return;
        }
        // Update interview progress with answer of current question 
        const currentQuestion=interviewProgress[currentIndex];
        currentQuestion.Answer=answer;
        const temp=[...interviewProgress]
        temp.splice(currentIndex, 1, currentQuestion)
        setInterviewProgress(temp);

        // Refresh answer box and prepare input for next API call
        setAnswer("");  
        const payload= {next_role:title,interview_progress:interviewProgress,current_role:user.Designation, skills:user.Skills}
        
        setLoading(true);
        if(interviewProgress.length===MAX_QUESTIONS){
            setInterViewON(false)
            //await delay(1000);    
            const feedbackJson=await getFeedback(payload);
            sendFeedbackData(feedbackJson.feedback)           
        }
        else{
            const nextQuestionJson=await getNextQuestion(payload);
            const nextQuestion=nextQuestionJson.next_message
            setCurrentIndex(currentIndex => currentIndex + 1);
            setInterviewProgress([...interviewProgress, {Id:currentIndex+2, Question:nextQuestion, Answer:''}])     
        }
        setLoading(false);
    }

    return (
        <div id="chat-box">
            <h2>AI based Mock Interview</h2>
            <span style={{'fontSize':'x-small'}}>Practise with interview questions tailored to your profile.</span>
            <div id="questions">
                <label>Job title </label>
                <div id="title-start">          
                    <div className='left-item'>
                        <Textbox placeholder="Enter job title and click start button" value={title} textChange={onTitleChange}/> 
                    </div>
                    <div className='right-item'>
                        <Button label="Start" variant='right-curved' buttonClick={onStartClick} disabled={interviewON}/>
                    </div>         
                </div>      
                <div id="text-area">
                    {interviewProgress.map((item) => (
                    <div className="single-turn" key={item.Id}>
                        <div className="interviewer-box">
                            <span>{item.Question}</span>
                        </div>
                        {item.Answer!=="" && (
                        <div className="candidate-box">
                            <span>{item.Answer}</span>
                        </div>
                        )}
                    </div>
                    ))}
                </div>
                <div id="answer-submit">
                    <div className='left-item'>
                        <Textbox placeholder="Type your answer here" value={answer} disabled={!interviewON} textChange={onAnswerChange}/> 
                    </div>
                    <div className='right-item'>
                        <Button label="Submit" buttonClick={submitAnswer} disabled={!interviewON}/>
                    </div>
                </div>
            </div>  
            <ToastContainer />
            <Spinner loading={loading} />
        </div>
    );
}