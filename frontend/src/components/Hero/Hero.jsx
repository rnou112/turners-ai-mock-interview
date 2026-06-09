import Button from '../shared/Button/Button'
import Card from '../shared/Card/Card'

import './Hero.css'

export default function Hero({ letsGoClick }) {
  return (
    <div id="hero-container" className="center">
        <h2>Unlock Your Interview Success in 3 Steps!</h2>
        <div id="steps">
          <Card title="Enter your Role">
            <p>AI will generate potential interview questions based on the role you choose. Enter your target role for the best results.</p>
          </Card>
          <Card title="Start Your Mock Interview">
            <p>After your questions are generated, start your mock interview to experience a realistic interview session.</p>
          </Card>
          <Card title="Get AI-Based Feedback">
            <p>See the instant feedback, once your mock interview is complete. Now you’re ready for the real one!</p>
          </Card>
        </div>
        <div id="btn-hero">
            <Button label="Let's Go" variant="curved" buttonClick={letsGoClick} />
        </div>
    </div>
  );
}