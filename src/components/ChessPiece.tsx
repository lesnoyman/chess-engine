import {
  ChessBishop,
  ChessKing,
  ChessKnight,
  ChessPawn,
  ChessQueen,
  ChessRook,
} from 'lucide-react';
import type { Piece } from '../types/chess';
import './ChessPiece.css';

const pieceIcons = {
  king: ChessKing,
  queen: ChessQueen,
  rook: ChessRook,
  bishop: ChessBishop,
  knight: ChessKnight,
  pawn: ChessPawn,
} as const;

const piecePalette = {
  white: {
    fill: '#cdd9ea',
    accent: '#cdd9ea',
  },
  black: {
    fill: '#1e293b',
    accent: '#1e293b',
  },
} as const;

interface ChessPieceProps {
  piece: Piece;
}

export function ChessPiece({ piece }: ChessPieceProps) {
  const Icon = pieceIcons[piece.type];
  const palette = piecePalette[piece.color];

  return (
    <Icon
      className={`chess-piece chess-piece--${piece.color}`}
      size={40}
      stroke={palette.accent}
      strokeWidth={piece.color === 'white' ? 2.25 : 2}
      aria-hidden
    />
  );
}
