import './ChessBoard.css';
import { ChessEngine, ChessPiece, type ChessBoard } from '../engine/Engine';
import { useEffect, useState } from 'react';
import { BoardFigure } from './BoardFigure';

const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

const chess = new ChessEngine();

export function ChessBoard() {
  const [board, setBoard] = useState<ChessBoard>([]);

  useEffect(() => {
    chess.initBoard();

    const newBoard = chess.getBoard();
    setBoard(newBoard);
  }, [])
  return (
    <div className="chess-board-wrapper">
      <div className="chess-board" role="img" aria-label="Chess board at starting position">
        {board.map((row, rowIndex) =>
          row.map((piece: ChessPiece | null, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0;

            return (
              <div
                key={`${files[colIndex] + rowIndex}`}
                className={`chess-square ${isLight ? 'chess-square--light' : 'chess-square--dark'}`}
              >
                {piece && <BoardFigure piece={piece} />}
              </div>
            );
          }),
        )}
      </div>

      <div className="chess-board-labels chess-board-labels--files" aria-hidden>
        {files.map((file) => (
          <span key={file}>{file}</span>
        ))}
      </div>

      <div className="chess-board-labels chess-board-labels--ranks" aria-hidden>
        {ranks.map((rank) => (
          <span key={rank}>{rank}</span>
        ))}
      </div>
    </div>
  );
}
