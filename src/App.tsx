import { useState } from 'react';
import './App.css';
import Button from './Button.tsx';
import closedInvite from './assets/closed_envelope.png';
import openInvite from './assets/open_envelope.png';
import cardFront from './assets/card_front.png';
import cardDetails from './assets/card_back.png';


function App() {
  const [step, setStep] = useState(0);

  function handleClick() {
    if (step < 3) {
      setStep((prev) => prev + 1);
    }
  }

  const imageSrc = step === 0 ? closedInvite : step === 1 ? openInvite : step === 2 ? cardFront : cardDetails;
  const imageAlt = step === 0 ? 'Closed envelope' : step === 1 ? 'Open envelope' : 'Invitation card';

  function switchButton() {
    const buttonText = step === 0 ? 'open it?' : step === 1 ? 'open the card!' : step === 2 ? 'view details!' : 'Screenshot this page :)'; 
    return buttonText; 
  }

  return (
    <div className="invite">
      <div className="card-container"> 
        <img
          src={imageSrc}
          className={step === 2 ? 'card' : 'envelope'}
          alt={imageAlt}
        />
        <div className={`overlay-text ${step === 2 ? 'overlay-step-2' : 'overlay-step-3'}`}>
          {step === 2 ? (
            'Phoenix and Emily\'s birthday party!'
          ) : step === 3 ? (
            <>
              <div><strong>Date:</strong> Saturday, July 4th, 7 PM</div>
              <div><strong>Location:</strong> 3228 W Agate Court</div>
              <div><strong>Theme:</strong> Dress as something we like!</div>
              <div>♡</div>
            </>
          ) : (
            ''
          )}
        </div>
      </div>
      <Button 
        border="20px solid #e6a1d2"
        color="#f7daef"
        height="100px"
        onClick={handleClick}
        radius="0"
        width="200px"
        disabled={step === 3}
      >
        {switchButton()}
      </Button>
    </div>
  );
}

export default App;
