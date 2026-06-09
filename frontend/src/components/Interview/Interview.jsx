import { useState, useEffect, useRef } from "react";
import {countWords} from '../../utils/index.js'

import './Interview.css'


export default function Interview() {
    const [showFeedback, setShowFeedback] = useState(false)
    const[ feedback, setFeedback] = useState("")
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

    const triggerFeedbackEvent = () => {
        setShowFeedback(true)
        setFeedback(feedbackText)
    }

    return (
        <div ref={interviewSection} id="split-section">
            <div id="title-questions">
                <div id="inner-title-questions">
                    <h2>AI Mock Interview</h2>
                    <div className="center">
                        <input type="button" value="Feedback" onClick={() => triggerFeedbackEvent()} />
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