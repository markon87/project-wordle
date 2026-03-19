import React from "react";

function KeyboardButton({ keyValue, validatedGuesses }) {
    // Find the status of this key across all validated guesses
    let keyStatus = '';
    
    for (const guess of validatedGuesses) {
        for (const letter of guess) {
            if (letter.letter === keyValue) {
                // Prioritize status: correct > misplaced > incorrect
                if (letter.status === 'correct') {
                    keyStatus = 'correct';
                    break;
                } else if (letter.status === 'misplaced' && keyStatus !== 'correct') {
                    keyStatus = 'misplaced';
                } else if (letter.status === 'incorrect' && keyStatus === '') {
                    keyStatus = 'incorrect';
                }
            }
        }
        if (keyStatus === 'correct') break; // No need to check further
    }
    
    return (
        <button className={`keyboard-key ${keyStatus}`}>
            {keyValue}
        </button>
    );
}

export default KeyboardButton;