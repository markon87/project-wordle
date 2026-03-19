import React from "react";
import { range } from "../../utils";
import { checkGuess } from "../../game-helpers";

function Guess({ value, answer }) {
    const checkedGuess = value ? checkGuess(value.guess, answer) : undefined;
    
    return (
        <p className="guess">
            {range(5).map((num) => {
                return (
                    <span
                        key={num}
                        className={`cell ${value ? checkedGuess[num].status : ""}`}>
                        {value ? value.guess[num] : undefined}
                    </span>
                );
            })}
        </p>
    );
}

export default Guess;