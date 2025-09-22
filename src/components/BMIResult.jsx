export default function BMIResult({ bmi }) {
    if (!bmi || isNaN(bmi)) return null; 
  
    const getCategory = () => {
      const val = parseFloat(bmi);
      if (val < 18.5) return "Underweight";
      if (val < 25) return "Normal";
      if (val < 30) return "Overweight";
      return "Obese";
    };
  
    return (
      <div className="result">
        <h2>Your BMI: {bmi.toFixed(2)}</h2>
        <p>Category: {getCategory()}</p>
      </div>
    );
  }
  