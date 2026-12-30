// src/components/SelectableCard.tsx
import React, { ReactElement } from 'react';

interface SelectableCardProps {
  icon: ReactElement;
  primaryText: string;
  secondaryText?: string;
  isSelected: boolean;
  onClick: () => void;
}

const SelectableCard: React.FC<SelectableCardProps> = ({
  icon,
  primaryText,
  secondaryText,
  isSelected,
  onClick,
}) => {
  return (
    <div
      className={`selectable-card ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      <div className="card-icon">{icon}</div>
      <div className="card-text">
        <span className="card-primary-text">{primaryText}</span>
        {secondaryText && <span className="card-secondary-text">{secondaryText}</span>}
      </div>
    </div>
  );
};

export default SelectableCard;