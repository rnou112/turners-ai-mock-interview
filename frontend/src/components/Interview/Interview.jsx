import { useState } from 'react'
import './Interview.css'

export default function Interview() {
    const [showFeedback, setShowFeedback] = useState(false)

    return (
        <div id="split-section">
            <div id="questions">
                <h2>Question 1</h2>
                <div className="center">
                    <input type="button" value="Feedback" onClick={() => setShowFeedback(true)} />
                </div>  
            </div>
            {showFeedback && (
            <div id="feedback">
                <h2>Feedback</h2>
            </div>
            )}
        </div>
    );
}