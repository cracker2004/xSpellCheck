import React, { useState } from 'react'

const customDictionary = {
  teh: "the",

  wrok: "work",

  fot: "for",

  exampl: "example",
};

const App = () => {
  const [word, setWord] = useState("")
  const [text, setText] = useState("")

  const handleChange = (e) => {
    const newText = e.target.value;
    setText(newText);

    const arr = newText.split(" ");

    // find the first misspelled word that exists in the dictionary
    const temp = arr.find((w) => customDictionary[w.toLowerCase()]);

    if (temp) {
      setWord(customDictionary[temp.toLowerCase()]); 
    } else {
      setWord("");
    }
  };
  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>
      <textarea name="" id="" value={text} onChange={(e) => handleChange(e)} ></textarea>
      {word && <h3>
        Did you mean: <span>{word}</span>?
      </h3>}
    </div>
  );
}

export default App