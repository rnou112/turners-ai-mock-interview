//const API_HOST =import.meta.env.VITE_API_HOST;  
const  API_HOST="http://localhost:3000"

export async function getNextQuestion() {
    /* formData
    const response = await fetch(`${API_HOST}/vehicle`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
    */
   return "I am a random question"
}

export async function getFeedback() {
    /*
    const response = await fetch(`${API_HOST}/vehicle`, {
        method: 'POST',
        body: formData
    });

    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }
    return response.json();
    */
   const feedbackText = `Based on your responses, we recommend focusing on improving your data structures and algorithms skills. Consider practicing coding problems on platforms like LeetCode or HackerRank to enhance your problem-solving abilities. Additionally, reviewing system design concepts and practicing mock interviews can help you perform better in future interviews. Keep up the good work and continue honing your skills!
           We appreciate your participation in our AI Mock Interview. Your insights and feedback are invaluable to us as we strive to improve our platform. Thank you for taking the time to share your thoughts with us!` 
   return feedbackText
}