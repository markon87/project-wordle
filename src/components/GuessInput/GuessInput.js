import React from "react";

function GuessInput({ createGuess, disabled }) {
    const [inputValue, setInputValue] = React.useState("");

    function handleSubmit(event, inputValue) {
        event.preventDefault();

        createGuess(inputValue);
        setInputValue("");
    }

    function handleInputChange(event) {
        const newInputValue = event.target.value.toUpperCase();
        
        setInputValue(newInputValue);
    }

  return (
    <form className="guess-input-wrapper" onSubmit={(event) => handleSubmit(event, inputValue)}>
      <label htmlFor="guess-input">Enter guess:</label>
      <input 
        id="guess-input" 
        type="text" 
        disabled={disabled}
        value={inputValue} 
        onChange={handleInputChange} 
        pattern="[A-Z]{5}" 
        title="Enter 5 letters word"  
        maxLength={5}
        required 
        />
    </form>
  );
}

export default GuessInput;