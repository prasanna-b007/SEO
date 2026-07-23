import { useState, useEffect } from "react";

function LoadingSpinner() {
  const steps = [
    "Downloading HTML",
    "Extracting SEO Data",
    "Running SEO Analysis",
    "Calculating Score",
    "Generating Report"
  ];
  
  const [currentStep, setCurrentStep] = useState(0);

  // Simulate progress through steps while waiting for backend
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < steps.length - 1) return prev + 1;
        return prev;
      });
    }, 1500); // Progress every 1.5s
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-container">
      <div className="spinner"></div>
      <h2 className="loading-title">Analyzing Website...</h2>
      
      <div className="loading-steps">
        {steps.map((step, index) => (
          <div 
            key={index} 
            className={`step ${index < currentStep ? 'completed' : index === currentStep ? 'active' : 'pending'}`}
          >
            <span className="step-icon">
              {index < currentStep ? '✔' : index === currentStep ? '⚙' : '⏳'}
            </span>
            <span className="step-text">{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LoadingSpinner;
