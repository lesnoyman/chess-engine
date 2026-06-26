import type { Board, Piece } from '../types/chess';

const backRank = (color: Piece['color']): Piece[] => [
  { type: 'rook', color },
  { type: 'knight', color },
  { type: 'bishop', color },
  { type: 'queen', color },
  { type: 'king', color },
  { type: 'bishop', color },
  { type: 'knight', color },
  { type: 'rook', color },
];

const pawnRow = (color: Piece['color']): Piece[] =>
  Array.from({ length: 8 }, () => ({ type: 'pawn', color }));

const emptyRow = () => Array.from({ length: 8 }, () => null);

export const startingPosition: Board = [
  backRank('black'),
  pawnRow('black'),
  emptyRow(),
  emptyRow(),
  emptyRow(),
  emptyRow(),
  pawnRow('white'),
  backRank('white'),
];
