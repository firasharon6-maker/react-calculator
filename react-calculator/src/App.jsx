import { useState } from "react";
import "./App.css";

const App = () => {
  const [number, setNumber] = useState("");


  const [first, setFirst] = useState(null);


  const [operator, setOperator] = useState("");

  function addNumber(value) {
    setNumber(prev => prev + value);
  }

  function chooseOperator(value) {
    if (number === "") return;

    setFirst(Number(number));
    setOperator(value);
    setNumber("");
  }

  function calculate() {
    if (first === null || number === "")
      return;

    const second = Number(number);
    let result;

    if (operator === "+") {
      result = first + second;
    } else if (operator === "-") {
      result = first - second;
    } else if (operator === "*") {
      result = first * second;
    } else if (operator === "/") {
      result = second === 0 ? "Error" : first / second;
    } else {
      return;
    }

    setNumber(String(result));
    setFirst(null);
    setOperator("");
  }

  function clear() {
    setNumber("");
    setFirst(null);
    setOperator("");
  }

  return (
    <div className="calculator">

      <h1>{number || "0"}</h1>

      <div className="buttons">

        {[7, 8, 9, 4, 5, 6, 1, 2, 3, 0].map(num => (
          <button
            key={num}
            onClick={() => addNumber(num)}
          >
            {num}
          </button>
        ))}

        {["+", "-", "*", "/"].map(op => (
          <button
            key={op}
            onClick={() => chooseOperator(op)}
          >
            {op}
          </button>
        ))}

        <button onClick={clear}>AC</button>
        <button onClick={calculate}>=</button>

      </div>
    </div>
  );
};

export default App;