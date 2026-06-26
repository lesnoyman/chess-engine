export type ChessPieceType = 'pawn' | 'rook' | 'bishop' | 'knight' | 'king' | 'queen';
export type ChessCellType = 'default' | 'special' | 'attack' | 'move' | 'threat';

export class Board {
    readonly cells: Map<string, Cell>;

    constructor() {
        this.cells = new Map();
    }
}

export class Cell {
    readonly type: ChessCellType;
    readonly piece: ChessPiece | null;

    constructor(_type: ChessCellType = 'default', _piece: ChessPiece | null = null) {
        this.type = _type;
        this.piece = _piece;
    }
}

export class ChessPiece {
    readonly type: ChessPieceType;

    constructor(_type: ChessPieceType) {
        this.type = _type;
    }

    getAvailableCells() {
        const availableCells = new Set();

        return availableCells;
    }
}

