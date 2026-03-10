interface MenuProps {
  onSelect: (screen: 'POT_ODDS' | 'EV' | 'SPR') => void;
  onBack: () => void;
}

export function Menu({ onSelect, onBack }: MenuProps) {
  return (
    <div className="container">
      <h1>Select Training Mode</h1>
      <div className="button-group">
        <button onClick={() => onSelect('POT_ODDS')}>Pot Odds</button>
        <button onClick={() => onSelect('EV')}>EV</button>
        <button onClick={() => onSelect('SPR')}>SPR</button>
      </div>
      <button className="back-button" onClick={onBack}>Back</button>
    </div>
  );
}
