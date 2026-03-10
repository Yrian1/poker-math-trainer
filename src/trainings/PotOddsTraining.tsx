import { useState } from 'react';
import { Table } from '../interface/Table';

interface PotOddsTrainingProps {
  onBack: () => void;
}

export function PotOddsTraining({ onBack }: PotOddsTrainingProps) {
  const BB = 2;
  const initialStack = 100 * BB;

  const [pot, setPot] = useState(() => (Math.floor(Math.random() * 30) + 10) * BB);
  const [bet, setBet] = useState(() => (Math.floor(Math.random() * 13) + 2) * BB);
  const [heroStack] = useState(initialStack);
  const [villainStack, setVillainStack] = useState(() => initialStack - ((Math.floor(Math.random() * 13) + 2) * BB));
  
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [round, setRound] = useState(1);
  const [finished, setFinished] = useState(false);
  const [totalAccuracy, setTotalAccuracy] = useState(0);

  const generateRound = () => {
    const newPot = (Math.floor(Math.random() * 30) + 10) * BB;
    const newBet = (Math.floor(Math.random() * 13) + 2) * BB;
    
    setPot(newPot);
    setBet(newBet);
    setVillainStack(initialStack - newBet);
    
    setInput('');
    setFeedback(null);
  };

  const checkAnswer = () => {
    const actualOdds = (bet / (pot + bet + bet)) * 100;
    const userOdds = parseFloat(input);

    if (isNaN(userOdds)) {
      setFeedback('Please enter a valid number');
      return;
    }

    const accuracy = Math.max(0, 100 - Math.abs(actualOdds - userOdds));
    setTotalAccuracy(prev => prev + accuracy);
    setFeedback(`Actual: ${actualOdds.toFixed(1)}%. Accuracy: ${accuracy.toFixed(1)}%`);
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
      <h2>Pot Odds Training (Round {round}/10)</h2>
      
      <div className="training-layout">
        <Table 
          pot={pot}
          villain={{
            stack: villainStack,
            bet: bet,
            betLabel: 'Bet'
          }}
          hero={{
            stack: heroStack,
            bet: bet,
            betLabel: 'To Call'
          }}
        />

        <div className="game-controls">
          <div className="control-header">What are your Pot Odds? (%)</div>
          <input 
            type="number" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Enter %"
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
