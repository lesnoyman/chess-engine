export type ChessPieceType = 'pawn' | 'rook' | 'bishop' | 'knight' | 'king' | 'queen';
// export type ChessCellType = 'default' | 'special' | 'attack' | 'move' | 'threat';
export type ChessPieceColor = 'light' | 'dark';

export type ChessBoard = Array<Array<ChessPiece | null>>;

// 8A-{Dark} -> 1H-{Light} => (8 -> 1) && (A -> H)

export class ChessEngine {
    private board: ChessBoard;

    constructor() {
        this.board = new Array();

        for (let i = 0; i < 8; i++) {
            this.board[i] = new Array();

            for (let j = 0; j < 8; j++) {
                this.board[i][j] = null;
            }
        }
    }

    initBoard() {
        // Dark
        this.board[0][0] = new Rook(this.board, 'dark');
        this.board[0][1] = new Knight(this.board, 'dark');
        this.board[0][2] = new Bishop(this.board, 'dark');
        this.board[0][3] = new Queen(this.board, 'dark');
        this.board[0][4] = new King(this.board, 'dark');
        this.board[0][5] = new Bishop(this.board, 'dark');
        this.board[0][6] = new Knight(this.board, 'dark');
        this.board[0][7] = new Rook(this.board, 'dark');

        for (let i = 0; i < 8; i++) {
            this.board[1][i] = new Pawn(this.board, 'dark');
        }

        // Light
        for (let i = 0; i < 8; i++) {
            this.board[6][i] = new Pawn(this.board, 'light');
        }

        this.board[7][0] = new Rook(this.board, 'light');
        this.board[7][1] = new Knight(this.board, 'light');
        this.board[7][2] = new Bishop(this.board, 'light');
        this.board[7][3] = new Queen(this.board, 'light');
        this.board[7][4] = new King(this.board, 'light');
        this.board[7][5] = new Bishop(this.board, 'light');
        this.board[7][6] = new Knight(this.board, 'light');
        this.board[7][7] = new Rook(this.board, 'light');
    }

    getBoard() {
        return this.board;
    }
}

export abstract class ChessPiece {
    readonly type: ChessPieceType;
    readonly color: ChessPieceColor;
    protected readonly board: ChessBoard;

    constructor(_board: ChessBoard, _type: ChessPieceType, _col: ChessPieceColor) {
        this.type = _type;
        this.color = _col;
        this.board = _board;
    }

    abstract getAvailableCells(): Array<Array<number>>;
}

export class Pawn extends ChessPiece {
    constructor(_board: ChessBoard, _col: ChessPieceColor) {
        super(_board, 'pawn', _col)
    }

    getAvailableCells(): Array<Array<number>> {
        const availablePositions: Array<Array<number>> = [];
        return availablePositions;
    }
}

export class Rook extends ChessPiece {
    constructor(_board: ChessBoard, _col: ChessPieceColor) {
        super(_board, 'rook', _col)
    }

    getAvailableCells(): Array<Array<number>> {
        const availablePositions: Array<Array<number>> = [];
        return availablePositions;
    }
}

export class Knight extends ChessPiece {
    constructor(_board: ChessBoard, _col: ChessPieceColor) {
        super(_board, 'knight', _col)
    }

    getAvailableCells(): Array<Array<number>> {
        const availablePositions: Array<Array<number>> = [];
        return availablePositions;
    }
}

export class Bishop extends ChessPiece {
    constructor(_board: ChessBoard, _col: ChessPieceColor) {
        super(_board, 'bishop', _col)
    }

    getAvailableCells(): Array<Array<number>> {
        const availablePositions: Array<Array<number>> = [];
        return availablePositions;
    }
}

export class King extends ChessPiece {
    constructor(_board: ChessBoard, _col: ChessPieceColor) {
        super(_board, 'king', _col)
    }

    getAvailableCells(): Array<Array<number>> {
        const availablePositions: Array<Array<number>> = [];
        return availablePositions;
    }
}

export class Queen extends ChessPiece {
    constructor(_board: ChessBoard, _col: ChessPieceColor) {
        super(_board, 'queen', _col)
    }

    getAvailableCells(): Array<Array<number>> {
        const availablePositions: Array<Array<number>> = [];
        return availablePositions;
    }
}