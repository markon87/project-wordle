import React from 'react';

import { sample } from '../../utils';
import { WORDS } from '../../data';
import GuessInput from '../GuessInput';
import GuessResults from '../GuessResults';
import Banner from '../Banner/Banner';
import { checkGuess } from '../../game-helpers';
import Keyboard from '../Keyboard/Keyboard';

// // Pick a random word on every pageload.
// const answer = sample(WORDS);
// // To make debugging easier, we'll log the solution in the console.
// console.info({ answer });

function Game() {
  const [guessWords, setGuessWords] = React.useState([]);
  const [answer, setAnswer] = React.useState(() =>  sample(WORDS));
  let status = "sad";

  console.info({ answer });

  function handleGameRestart (){
    setGuessWords([]);
    setAnswer(sample(WORDS));
  }

  function createGuess(word) {
    const newGuess = {
      id: crypto.randomUUID(),
      guess: word,
    }
    const newGuessList = [...guessWords, newGuess];
    setGuessWords(newGuessList);
  }

  guessWords.map((guess) => {
    const checkedGuess = checkGuess(guess.guess, answer);
    let i = 0;
    checkedGuess.map((letter) => {
      letter.status === "correct" && i++;
      if (i === 5) {
        status = "happy";
        console.log("Congratulations! You guessed the word!", status);
      }
    })
  });

  return (
    <>
      <GuessResults guessWords={guessWords} answer={answer} />
      <GuessInput createGuess={createGuess} disabled={guessWords.length >= 6 || status === "happy"} />
      <Keyboard guessWords={guessWords} answer={answer} />
      {(guessWords.length >= 6 || status === "happy") &&
         <Banner status={status} answer={answer} numOfGuesses={guessWords.length} onRestart={handleGameRestart} />
      }
    </>
  );
}

export default Game;
