import { useState } from 'react';
import BMIForm from './components/BMIForm.jsx';
import BMIResult from './components/BMIResult.jsx';
import './App.css';

function App() {
  const [bmi, setBmi] = useState(null);

  return (
    <div className="App">
      <h1>BMI Calculator</h1>
      <BMIForm onCalculate={(val) => setBmi(Number(val))} />
      {bmi && <BMIResult bmi={bmi} />}
    </div>
  );
}

export default App;
