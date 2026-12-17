import { StrictMode, useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import App from './App.jsx';
import './styles/global.css';

function Root() {
  const [isBooting, setIsBooting] = useState(true);

  return (
    <StrictMode>
      <AppProvider>
        {isBooting ? (
          <LoadingScreen onComplete={() => setIsBooting(false)} />
        ) : (
          <BrowserRouter>
            <App />
          </BrowserRouter>
        )}
      </AppProvider>
    </StrictMode>
  );
}

createRoot(document.getElementById('root')).render(<Root />);
