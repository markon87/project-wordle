import React from "react";
import { checkGuess } from "../../game-helpers";
import KeyboardButton from "../KeyboardButton/KeyboardButton";

const KEYBOARD = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Enter", "Z", "X", "C", "V", "B", "N", "M", "Delete"]
];

function Keyboard({ guessWords, answer }) {
    function validatedGuesses(guessWords, answer) {
        return guessWords.map((guess) => {
            const checkedGuess = checkGuess(guess.guess, answer);
            return checkedGuess;
        });
    }

    console.log(validatedGuesses(guessWords, answer));
    return (
        <div className="keyboard">
            {KEYBOARD.map((row, index) => {
                return (
                    <div key={index} className="keyboard-row">
                        {row.map((key) => {
                            return (
                                <KeyboardButton validatedGuesses={validatedGuesses(guessWords, answer)} keyValue={key} key={key} />
                            );
                        })}
                    </div>
                );
            })}
        </div>
    );
}

export default Keyboard;