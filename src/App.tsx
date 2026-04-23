import { useState } from 'react';
import BallDisplay from './Ball-display.tsx';
import './App.css';

const App = () => {
  const [numbers, setNumbers] = useState([5, 11, 16, 23, 32]);

  const generateNumbers = () => {
    const newNumbers: number[] = [];

    while (newNumbers.length < 5) {
      const randomNum = Math.floor(Math.random() * (36 - 5 + 1)) + 5;

      if (!newNumbers.includes(randomNum)) {
        newNumbers.push(randomNum);
      }
    }

    newNumbers.sort((a, b) => a - b);
    setNumbers(newNumbers);
  };

  return (
      <div className="container">
        <button onClick={generateNumbers}>New numbers</button>

        <div className="lottery-row">
          {numbers.map((num, index) => (
              <BallDisplay key={index} number={num} />
          ))}
        </div>
      </div>
  );
};

export default App;