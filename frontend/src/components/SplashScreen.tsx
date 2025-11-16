
import { useEffect, useState } from 'react';
import './SplashScreen.css';

const SplashScreen = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prevProgress => {
        if (prevProgress >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prevProgress + 1;
      });
    }, 30); // 30ms * 100 = 3000ms = 3s

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="preloader">
      <div className="preloader-content">
        <h1>Sangharsh Graphics</h1>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${progress}%` }}></div>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
