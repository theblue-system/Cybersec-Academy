import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { Achievement, ACHIEVEMENTS } from '../data/achievements';

interface GameState {
  playerName: string;
  totalScore: number;
  labProgress: Record<string, number>;
  achievements: Achievement[];
  streak: number;
}

type GameAction =
  | { type: 'SET_NAME'; payload: string }
  | { type: 'ADD_SCORE'; payload: { lab: string; points: number; achId?: string } }
  | { type: 'UNLOCK_ACH'; payload: string }
  | { type: 'RESET' };

const initialState: GameState = {
  playerName: 'Agent',
  totalScore: 0,
  labProgress: {},
  achievements: ACHIEVEMENTS.map(a => ({ ...a, unlocked: false })),
  streak: 0,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'SET_NAME':
      return { ...state, playerName: action.payload };
    case 'ADD_SCORE':
      const newProg = { ...state.labProgress, [action.payload.lab]: (state.labProgress[action.payload.lab] || 0) + action.payload.points };
      return {
        ...state,
        totalScore: state.totalScore + action.payload.points,
        labProgress: newProg,
        streak: action.payload.points > 0 ? state.streak + 1 : 0,
      };
    case 'UNLOCK_ACH':
      return {
        ...state,
        achievements: state.achievements.map(a => a.id === action.payload ? { ...a, unlocked: true } : a),
      };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
}

interface GameContextType {
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
  addPoints: (lab: string, points: number, achId?: string) => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  useEffect(() => {
    const saved = localStorage.getItem('cybersecGame');
    if (saved) {
      const parsed = JSON.parse(saved);
      dispatch({ type: 'ADD_SCORE', payload: { lab: '', points: parsed.totalScore } }); // Hacky init
      // Merge achievements etc.
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cybersecGame', JSON.stringify(state));
  }, [state]);

  const addPoints = (lab: string, points: number, achId?: string) => {
    dispatch({ type: 'ADD_SCORE' as const, payload: { lab, points, achId } });
    if (achId) dispatch({ type: 'UNLOCK_ACH' as const, payload: achId });
  };

  return (
    <GameContext.Provider value={{ state, dispatch, addPoints }}>
      {children}
    </GameContext.Provider>
  );
}

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be inside GameProvider');
  return context;
};

