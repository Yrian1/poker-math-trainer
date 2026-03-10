import { useState } from 'react'
import './App.css'
import { PotOddsTraining } from './trainings/PotOddsTraining';
import { EVTraining } from './trainings/EVTraining';
import { SPRTraining } from './trainings/SPRTraining';
import { Menu } from './interface/Menu';

type Screen = 'HOME' | 'MENU' | 'POT_ODDS' | 'EV' | 'SPR';

function App() {
  const [screen, setScreen] = useState<Screen>('HOME');

  const goToHome = () => setScreen('HOME');
  const goToMenu = () => setScreen('MENU');

  if (screen === 'HOME') {
    return (
      <div className="container">
        <h1>Poker Math Trainer</h1>
        <button className="main-button" onClick={goToMenu}>Math Trainer</button>
      </div>
    );
  }

  if (screen === 'MENU') {
    return <Menu onSelect={(s) => setScreen(s)} onBack={goToHome} />;
  }

  return (
    <div className="container">
      {screen === 'POT_ODDS' && <PotOddsTraining onBack={goToMenu} />}
      {screen === 'EV' && <EVTraining onBack={goToMenu} />}
      {screen === 'SPR' && <SPRTraining onBack={goToMenu} />}
    </div>
  );
}

export default App
