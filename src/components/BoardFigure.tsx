import {
  ChessBishop,
  ChessKing,
  ChessKnight,
  ChessPawn,
  ChessQueen,
  ChessRook,
} from 'lucide-react';
import './ChessPiece.css';
import type { ChessPiece } from '../engine/Engine';

const pieceIcons = {
  king: ChessKing,
  queen: ChessQueen,
  rook: ChessRook,
  bishop: ChessBishop,
  knight: ChessKnight,
  pawn: ChessPawn,
} as const;

const piecePalette = {
  light: {
    fill: '#cdd9ea',
    accent: '#cdd9ea',
  },
  dark: {
    fill: '#1e293b',
    accent: '#1e293b',
  },
} as const;

interface ChessPieceProps {
  piece: ChessPiece;
}

export function BoardFigure({ piece }: ChessPieceProps) {
  const Icon = pieceIcons[piece.type];
  const palette = piecePalette[piece.color];

  return (
    <Icon
      className={`chess-piece chess-piece--${piece.color}`}
      size={40}
      stroke={palette.accent}
      strokeWidth={piece.color === 'light' ? 2.25 : 2}
      aria-hidden
    />
  );
}
