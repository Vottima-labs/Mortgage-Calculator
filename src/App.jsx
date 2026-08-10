import './App.css'
import { useState } from "react";

function Header() {
  return (
    <h1 className='Title' id='Title'>
      Mortgage Calculator
    </h1>);
}

function UserInputs({ balance, setBalance, rate, setRate, term, setTerm, output, calculate }) {
  return (
    <>
      <div className='userInputs' id='userInputs'>
        <section className='inputWrapper'>
          <label htmlFor='balance'>Loan Balance</label>
          <span className="inputPrefix">$</span>
          <input
            id='balance'
            type='number'
            className='balanceNum'
            data-testid='balance'
            placeholder='$0.00'
            value={balance}
            onChange={(event) => setBalance(event.target.value)}
          />
        </section>

        <section className='inputWrapper'>
          <label htmlFor='rate'>Interest Rate (%)</label>
          <input
            id='rate'
            type='number'
            className='rateNum'
            data-testid='rate'
            placeholder='0.00%'
            step={0.01}
            value={rate}
            onChange={(event) => setRate(event.target.value)}
          />
          <span className="inputSuffix">%</span>
        </section>
        <section>
          <label htmlFor='term'>Loan Term (years)    </label>
          <select
            id='term'
            className='ignore'
            data-testid="term"
            value={term}
            onChange={(event) => setTerm(event.target.value)}
          >
            <option value="15">15 years</option>
            <option value="30">30 years</option>
          </select>
        </section>
        <button
          className="submitButton"
          data-testid="submit"
          id='submit'
          onClick={() => calculate(balance, rate, term)}
        >
          Calculate
        </button>
      </div >
      <div
        id='output'
        className='output'
        data-testid='output'
      >
        {output}
      </div>
    </>
  );
}

export default function App() {
  const [balance, setBalance] = useState("");
  const [rate, setRate] = useState("");
  const [term, setTerm] = useState("15");
  const [output, setOutput] = useState("");

  function calculate(balance, rate, term) {
    const principal = Number(balance);
    const annualRate = Number(rate);
    if (
      Number.isNaN(principal) ||
      Number.isNaN(annualRate) ||
      principal <= 0 ||
      annualRate <= 0
    ) {
      setOutput(`Please enter a valid dollar amount and interest rate.`);
      return;
    }
    const monthlyInterestRate = annualRate / 100 / 12;
    const numberOfPayments = Number(term) * 12;
    const interestGrowth = (1 + monthlyInterestRate) ** numberOfPayments;
    const monthlyPayment = principal * ((monthlyInterestRate * interestGrowth) / (interestGrowth - 1));
    setOutput(`$${monthlyPayment.toFixed(2)} is your payment`);
  }

  return (
    <>
      <Header />

      <UserInputs
        balance={balance}
        setBalance={setBalance}
        rate={rate}
        setRate={setRate}
        term={term}
        setTerm={setTerm}
        output={output}
        calculate={calculate}
      />
    </>
  )
};
