const API_HOST =import.meta.env.VITE_API_HOST;  

export async function getNextQuestion(payload) {
    //console.log(JSON.stringify(payload))
    const response = await fetch(`${API_HOST}/question`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
    });
    /*
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }*/
    return response.json(); 

    //return "I am next random question"
}

export async function getFeedback(payload) {
    
    const response = await fetch(`${API_HOST}/feedback`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body:  JSON.stringify(payload)
    });
    /*
    if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
    }*/
    return response.json();
    /*
    const feedbackText = `Based on your responses, we recommend focusing on improving your data structures and algorithms skills. Consider practicing coding problems on platforms like LeetCode or HackerRank to enhance your problem-solving abilities. Additionally, reviewing system design concepts and practicing mock interviews can help you perform better in future interviews. Keep up the good work and continue honing your skills!`       
    return feedbackText
    */
}