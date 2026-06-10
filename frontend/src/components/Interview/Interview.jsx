import { useState, useEffect, useRef } from "react";
import {countWords} from '../../utils/index.js'
import data from '../../data/profiles.json'

import ChatBox from '../Chatbox/Chatbox.jsx'
import Profile from '../Profile/Profile.jsx'

import './Interview.css'


export default function Interview() {
    const [showFeedback, setShowFeedback] = useState(false)
    const [feedback, setFeedback] = useState("")
   
    const handleTriggerFeedback = (feedback) => {
        setFeedback(feedback);
        setShowFeedback(true)
    };

    const feedbackText = `Based on your responses, we recommend focusing on improving your data structures and algorithms skills. Consider practicing coding problems on platforms like LeetCode or HackerRank to enhance your problem-solving abilities. Additionally, reviewing system design concepts and practicing mock interviews can help you perform better in future interviews. Keep up the good work and continue honing your skills!
        We appreciate your participation in our AI Mock Interview. Your insights and feedback are invaluable to us as we strive to improve our platform. Thank you for taking the time to share your thoughts with us!` 
    const lines= Math.ceil(countWords(feedbackText) / 10);

    const interviewSection = useRef(null);
    useEffect(() => {
        if (interviewSection.current) {
        interviewSection.current.scrollIntoView({
            behavior: "smooth", 
            block: "start"     
            });
        }
    }, []);

    /*
    const feedbackEvent = () => {
        setShowFeedback(true)
        setFeedback(feedbackText)
    }*/

    return (
        <div ref={interviewSection} id="split-section">
            <div id="left-section">
                <div id="profile-mock">
                    {!showFeedback && (
                    <div id="profile">
                        <Profile user={data.user}/>
                    </div>
                    )}
                    <div id="mock">
                        <ChatBox sendFeedbackData={handleTriggerFeedback} user={data.user}/>                  
                    </div>  
                </div>
            </div>
            {showFeedback && (
            <div id="feedback">
                <h2>Thank you for your time!</h2>
                <div className="typewriter" style={{animation: `reveal 3s steps(${lines}) forwards` }}>
                    <span>{feedback}</span>
                </div>
            </div>
            )}
        </div>
    );
}