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

export async function getFeedback(formData) {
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
   return "Feedback"
}