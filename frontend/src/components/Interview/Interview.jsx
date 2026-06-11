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

    const lines= Math.ceil(countWords(feedback) / 10);

    const interviewSection = useRef(null);
    useEffect(() => {
        if (interviewSection.current) {
        interviewSection.current.scrollIntoView({
            behavior: "smooth", 
            block: "start"     
            });
        }
    }, []);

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
            <div id="right-feedback">
                <h2>Thank you for your time!</h2>
                <div className="typewriter" style={{animation: `reveal 2s steps(${lines}) forwards` }}>
                    <span>{feedback}</span>
                </div>
            </div>
            )}
        </div>
    );
}