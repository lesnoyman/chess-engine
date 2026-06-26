import { startingPosition } from '../data/startingPosition';
import type { Piece } from '../types/chess';
import { ChessPiece } from './ChessPiece';
import './ChessBoard.css';

const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const ranks = ['8', '7', '6', '5', '4', '3', '2', '1'];

export function ChessBoard() {
  return (
    <div className="chess-board-wrapper">
      <div className="chess-board" role="img" aria-label="Chess board at starting position">
        {startingPosition.map((row, rowIndex) =>
          row.map((piece: Piece | null, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 === 0;

            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`chess-square ${isLight ? 'chess-square--light' : 'chess-square--dark'}`}
              >
                {piece && <ChessPiece piece={piece} />}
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
