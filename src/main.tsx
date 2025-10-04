import { createRoot } from "react-dom/client";
import { useState, useEffect } from "react";
import App from "./App.tsx";
import Preloader from "./components/Preloader.tsx";
import "./index.css";

const MainApp = () => {
  const [showPreloader, setShowPreloader] = useState(true);

  const handlePreloaderComplete = () => {
    // Add a small delay for smoother transition
    setTimeout(() => {
      setShowPreloader(false);
    }, 100);
  };

  return (
    <div style={{ position: 'relative', width: '100%', height: '100vh' }}>
      {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
      <div 
        style={{
          opacity: showPreloader ? 0 : 1,
          transition: 'opacity 0.6s ease-in-out',
          position: showPreloader ? 'absolute' : 'relative',
          width: '100%',
          height: '100%'
        }}
      >
        <App />
      </div>
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<MainApp />);
