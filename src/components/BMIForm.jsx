import { useState } from 'react';

export default function BMIForm({ onCalculate }) {
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!weight || !height) return;
    const hInMeters = height / 100;
    const bmi = parseFloat(weight) / ((parseFloat(height) / 100) ** 2);
onCalculate(bmi);

  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        type="number"
        placeholder="Weight (kg)"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />
      <input
        type="number"
        placeholder="Height (cm)"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />
      <button type="submit">Calculate BMI</button>
    </form>
  );
}
