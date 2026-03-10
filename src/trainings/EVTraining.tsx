import { useState } from 'react';
import { Table } from '../interface/Table';

interface EVTrainingProps {
  onBack: () => void;
}

export function EVTraining({ onBack }: EVTrainingProps) {
  const BB = 2;
  const initialStack = 100 * BB;

  const [winProb, setWinProb] = useState(() => Math.floor(Math.random() * 80) + 10);
  const [winAmount, setWinAmount] = useState(() => (Math.floor(Math.random() * 20) + 10) * BB);
  const [loseAmount, setLoseAmount] = useState(() => (Math.floor(Math.random() * 10) + 5) * BB);
  const [heroStack] = useState(initialStack);
  const [villainStack, setVillainStack] = useState(() => {
    const potBeforeCall = (Math.floor(Math.random() * 20) + 10) * BB;
    const callAmount = (Math.floor(Math.random() * 10) + 5) * BB;
    return initialStack - (potBeforeCall - callAmount);
  });
  const [pot, setPot] = useState(() => {
    const potBeforeCall = (Math.floor(Math.random() * 20) + 10) * BB;
    const callAmount = (Math.floor(Math.random() * 10) + 5) * BB;
    return potBeforeCall - callAmount;
  });

  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [round, setRound] = useState(1);
  const [finished, setFinished] = useState(false);
  const [totalAccuracy, setTotalAccuracy] = useState(0);

  const generateRound = () => {
    const newWinProb = Math.floor(Math.random() * 80) + 10;
    const newPotBeforeCall = (Math.floor(Math.random() * 20) + 10) * BB;
    const callAmount = (Math.floor(Math.random() * 10) + 5) * BB;
    
    setWinProb(newWinProb);
    setWinAmount(newPotBeforeCall); 
    setLoseAmount(callAmount);      
    
    setPot(newPotBeforeCall - callAmount);
    setVillainStack(initialStack - (newPotBeforeCall - callAmount));

    setInput('');
    setFeedback(null);
  };

  const checkAnswer = () => {
    const loseProb = 100 - winProb;
    const actualEV = (winProb / 100) * winAmount - (loseProb / 100) * loseAmount;
    const userEV = parseFloat(input);

    if (isNaN(userEV)) {
      setFeedback('Please enter a valid number');
      return;
    }

    const accuracy = Math.max(0, 100 - Math.abs(actualEV - userEV));
    setTotalAccuracy(prev => prev + accuracy);
    setFeedback(`Actual: ${actualEV.toFixed(1)}. Accuracy: ${accuracy.toFixed(1)}%`);
  };

  const nextRound = () => {
    if (round < 10) {
      setRound(round + 1);
      generateRound();
    } else {
      setFinished(true);
    }
  };

  if (finished) {
    return (
      <div className="container">
        <h2>Training Finished!</h2>
        <p>Average Accuracy: {(totalAccuracy / 10).toFixed(1)}%</p>
        <button onClick={onBack}>Finish</button>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>EV Training (Round {round}/10)</h2>

      <div className="training-layout">
        <Table 
          pot={pot}
          villain={{
            stack: villainStack,
            extraInfo: `Win: ${100 - winProb}%`
          }}
          hero={{
            stack: heroStack,
            extraInfo: `Win: ${winProb}%`,
            bet: loseAmount,
            betLabel: 'Call'
          }}
        />

        <div className="game-controls">
          <div className="control-header">
            Risking <strong>${loseAmount}</strong> to win <strong>${winAmount}</strong>. What is the EV?
          </div>
          <input 
            type="number" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Enter EV"
            disabled={feedback !== null}
            autoFocus
          />
          <div className="button-group-row">
            {!feedback ? (
              <button onClick={checkAnswer}>Check</button>
            ) : (
              <button onClick={nextRound}>Next Round</button>
            )}
          </div>
          {feedback && (
            <div className="feedback">
              {feedback}
            </div>
          )}
        </div>
      </div>
      <button className="back-button" onClick={onBack}>Back to Menu</button>
    </div>
  );
}
