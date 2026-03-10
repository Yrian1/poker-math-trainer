import { useState } from 'react';
import { Table } from '../interface/Table';

interface SPRTrainingProps {
  onBack: () => void;
}

export function SPRTraining({ onBack }: SPRTrainingProps) {
  const BB = 2;

  const [stack, setStack] = useState(() => (Math.floor(Math.random() * 70) + 20) * BB);
  const [pot, setPot] = useState(() => (Math.floor(Math.random() * 15) + 5) * BB);
  const [heroStack, setHeroStack] = useState(() => (Math.floor(Math.random() * 70) + 20) * BB);
  const [villainStack, setVillainStack] = useState(() => (Math.floor(Math.random() * 70) + 20) * BB);

  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);
  const [round, setRound] = useState(1);
  const [finished, setFinished] = useState(false);
  const [totalAccuracy, setTotalAccuracy] = useState(0);

  const generateRound = () => {
    const newPot = (Math.floor(Math.random() * 15) + 5) * BB;
    const remainingStack = (Math.floor(Math.random() * 70) + 20) * BB;
    
    setPot(newPot);
    setStack(remainingStack);
    setHeroStack(remainingStack);
    setVillainStack(remainingStack); 

    setInput('');
    setFeedback(null);
  };

  const checkAnswer = () => {
    const actualSPR = stack / pot;
    const userSPR = parseFloat(input);

    if (isNaN(userSPR)) {
      setFeedback('Please enter a valid number');
      return;
    }

    const percentageError = Math.abs((actualSPR - userSPR) / actualSPR) * 100;
    const accuracy = Math.max(0, 100 - percentageError);
    setTotalAccuracy(prev => prev + accuracy);
    setFeedback(`Actual: ${actualSPR.toFixed(1)}. Accuracy: ${accuracy.toFixed(1)}%`);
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
      <h2>SPR Training (Round {round}/10)</h2>

      <div className="training-layout">
        <Table 
          pot={pot}
          villain={{
            stack: villainStack
          }}
          hero={{
            stack: heroStack,
            extraInfo: <span style={{ color: '#FFD700', fontWeight: 'bold' }}>Eff. Stack: ${stack}</span>
          }}
        />

        <div className="game-controls">
          <div className="control-header">What is the SPR (Stack-to-Pot Ratio)?</div>
          <input 
            type="number" 
            value={input} 
            onChange={(e) => setInput(e.target.value)} 
            placeholder="Enter SPR"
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
