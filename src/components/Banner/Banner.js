import React from "react";

function Banner({ status, answer, numOfGuesses, onRestart }) {
    return (
        <div className={`${status} banner`}>
            {status === "happy" ? (
                <p>
                    <strong>Congratulations!</strong> Got it in {" "}
                    <strong>{numOfGuesses} guesses</strong>.
                </p>
            ) : (
                <p>Sorry, the correct answer is <strong>{answer}</strong>.</p>
            )}
            <button onClick={onRestart} className="game-restart">Restart Game</button>
        </div>
    )
}

export default Banner;