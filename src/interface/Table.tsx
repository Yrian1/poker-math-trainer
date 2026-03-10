import React from 'react';
import tableSvg from '../assets/poker-table-svgrepo-com.svg';
import heroAvatar from '../assets/poker-face-hero-svgrepo.svg';
import villainAvatar from '../assets/poker-face-vilain.svg';
import chipIcon from '../assets/poker-chip-svgrepo-com.svg';

interface PlayerProps {
  stack: number;
  bet?: number;
  betLabel?: string;
  extraInfo?: React.ReactNode;
  isHero?: boolean;
}

interface TableProps {
  pot: number;
  villain: PlayerProps;
  hero: PlayerProps;
}

export function Table({ pot, villain, hero }: TableProps) {
  return (
    <div className="table-container">
      <img src={tableSvg} alt="Poker Table" className="table-image" />
      
      <div className="table-overlay">
        {/* Pot Display in the center */}
        <div className="pot-display">
          Pot: ${pot}
        </div>

        {/* Villain at the top */}
        <div className="player-info villain">
          <img src={villainAvatar} alt="Villain" className="player-avatar" />
          {villain.extraInfo && <div className="info-bubble">{villain.extraInfo}</div>}
          <div className="stack-value">${villain.stack}</div>
          {villain.bet !== undefined && (
            <div className="bet-container">
              <div className="bet-bubble">{villain.betLabel || 'Bet'}: ${villain.bet}</div>
              <img src={chipIcon} alt="Chip" className="chip-icon" />
            </div>
          )}
        </div>

        {/* Hero at the bottom */}
        <div className="player-info hero">
          <img src={heroAvatar} alt="Hero" className="player-avatar" />
          {hero.extraInfo && <div className="info-bubble">{hero.extraInfo}</div>}
          <div className="stack-value">${hero.stack}</div>
          {hero.bet !== undefined && (
            <div className="bet-container">
              <div className="bet-bubble" style={{ background: hero.betLabel?.includes('Call') ? 'var(--accent-color)' : 'var(--primary-color)' }}>
                {hero.betLabel || 'Bet'}: ${hero.bet}
              </div>
              <img src={chipIcon} alt="Chip" className="chip-icon" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
