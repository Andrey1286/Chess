// ============================================================
// ФИГУРЫ — настоящие изображения (стандартный набор)
// ============================================================
const PIECE_IMAGES = {
    wK: 'https://upload.wikimedia.org/wikipedia/commons/4/42/Chess_klt45.svg',
    wQ: 'https://upload.wikimedia.org/wikipedia/commons/1/15/Chess_qlt45.svg',
    wR: 'https://upload.wikimedia.org/wikipedia/commons/7/72/Chess_rlt45.svg',
    wB: 'https://upload.wikimedia.org/wikipedia/commons/b/b1/Chess_blt45.svg',
    wN: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Chess_nlt45.svg',
    wP: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Chess_plt45.svg',
    bK: 'https://upload.wikimedia.org/wikipedia/commons/f/f0/Chess_kdt45.svg',
    bQ: 'https://upload.wikimedia.org/wikipedia/commons/4/47/Chess_qdt45.svg',
    bR: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/Chess_rdt45.svg',
    bB: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Chess_bdt45.svg',
    bN: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Chess_ndt45.svg',
    bP: 'https://upload.wikimedia.org/wikipedia/commons/c/c7/Chess_pdt45.svg'
};

// ============================================================
// СОСТОЯНИЕ
// ============================================================
const state = {
    time: 5,
    difficulty: 'medium',
    side: 'white',
    theme: 'classic',
    game: null,
    playerColor: 'w',
    selectedSquare: null,
    legalMovesForSelected: [],
    whiteTime: 300,
    blackTime: 300,
    timerInterval: null,
    lastMove: null,
    pendingPromotion: null,
};

// ============================================================
// МЕНЮ
// ============================================================
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const group = card.dataset.group;
        document.querySelectorAll(`.card[data-group="${group}"]`).forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state[group] = card.dataset.value;
        console.log(`Выбрано: ${group} = ${card.dataset.value}`);
    });
});

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('back-btn').addEventListener('click', () => {
    if (state.timerInterval) clearInterval(state.timerInterval);
    document.getElementById('menu-screen').classList.add('active');
    document.getElementById('game-screen').classList.remove('active');
});
document.getElementById('gameover-new').addEventListener('click', () => {
    document.getElementById('gameover-modal').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('menu-screen').classList.add('active');
});

// ============================================================
// СТАРТ ИГРЫ
// ============================================================
function startGame() {
    let side = state.side;
    if (side === 'random') side = Math.random() < 0.5 ? 'white' : 'black';
    state.playerColor = side === 'white' ? 'w' : 'b';

    console.log('=== ИГРА НАЧИНАЕТСЯ ===');
    console.log('Игрок играет за:', state.playerColor === 'w' ? 'БЕЛЫХ' : 'ЧЁРНЫХ');

    state.whiteTime = state.time * 60;
    state.blackTime = state.time * 60;
    state.game = new Chess();
    state.selectedSquare = null;
    state.legalMovesForSelected = [];
    state.lastMove = null;

    document.getElementById('menu-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');

    const board = document.getElementById('board');
    board.className = 'board theme-' + state.theme;

    // Обновляем модалку превращения
    document.querySelectorAll('.promo-piece').forEach(el => {
        const pieceType = el.dataset.piece.toUpperCase();
        el.innerHTML = `<img src="${PIECE_IMAGES[state.playerColor + pieceType]}" alt="">`;
    });

    renderBoard();
    updateStatus();
    startTimer();

    // Если игрок чёрными — ИИ (белый) ходит первым
    if (state.playerColor === 'b') {
        console.log('Игрок чёрный, ИИ ходит первым');
        setTimeout(aiMove, 500);
    } else {
        console.log('Игрок белый, ходит первым');
    }
}

// ============================================================
// РЕНДЕР ДОСКИ
// ============================================================
function renderBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';

    const boardArray = state.game.board();
    const files = state.playerColor === 'w' ? 'abcdefgh' : 'hgfedcba';
    const ranks = state.playerColor === 'w' ? '12345678' : '87654321';

    // Клетки
    for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
            const row = state.playerColor === 'w' ? r : 7 - r;
            const file = state.playerColor === 'w' ? f : 7 - f;
            const squareName = files[f] + ranks[r];

            const sq = document.createElement('div');
            sq.className = 'square ' + ((row + file) % 2 === 0 ? 'light' : 'dark');
            sq.dataset.square = squareName;
            sq.style.gridRow = (r + 1);
            sq.style.gridColumn = (f + 2);

            if (state.selectedSquare === squareName) sq.classList.add('selected');
            if (state.lastMove && (state.lastMove.from === squareName || state.lastMove.to === squareName)) {
                sq.classList.add('last-move');
            }

            const piece = state.game.get(squareName);
            if (piece && state.game.in_check() && piece.type === 'k' && piece.color === state.game.turn()) {
                sq.classList.add('check');
            }

            if (piece) {
                const pieceEl = document.createElement('div');
                pieceEl.className = 'piece';
                pieceEl.innerHTML = `<img src="${PIECE_IMAGES[piece.color + piece.type.toUpperCase()]}" alt="${piece.color}${piece.type}">`;
                sq.appendChild(pieceEl);
            }

            if (state.legalMovesForSelected.some(m => m.to === squareName)) {
                const marker = document.createElement('div');
                marker.className = piece ? 'capture-ring' : 'move-dot';
                sq.appendChild(marker);
            }

            sq.addEventListener('click', () => onSquareClick(squareName));
            board.appendChild(sq);
        }
    }

    // Координаты
    for (let i = 0; i < 8; i++) {
        const fileCoord = document.createElement('div');
        fileCoord.className = 'coord';
        fileCoord.textContent = files[i];
        fileCoord.style.gridRow = 9;
        fileCoord.style.gridColumn = (i + 2);
        board.appendChild(fileCoord);

        const rankCoord = document.createElement('div');
        rankCoord.className = 'coord';
        rankCoord.textContent = ranks[7 - i];
        rankCoord.style.gridRow = (i + 1);
        rankCoord.style.gridColumn = 1;
        board.appendChild(rankCoord);
    }
}

// ============================================================
// ВЗАИМОДЕЙСТВИЕ
// ============================================================
function onSquareClick(squareName) {
    const piece = state.game.get(squareName);
    const isMyTurn = state.game.turn() === state.playerColor;

    // Если уже выбрана фигура и кликнули на возможный ход
    if (state.selectedSquare && state.legalMovesForSelected.some(m => m.to === squareName)) {
        tryMove(state.selectedSquare, squareName);
        return;
    }

    // Разрешаем выбирать ТОЛЬКО свои фигуры и ТОЛЬКО в свой ход
    if (piece && piece.color === state.playerColor && isMyTurn) {
        state.selectedSquare = squareName;
        state.legalMovesForSelected = state.game.moves({ square: squareName, verbose: true });
        renderBoard();
    } else {
        state.selectedSquare = null;
        state.legalMovesForSelected = [];
        renderBoard();
    }
}

function tryMove(from, to) {
    const piece = state.game.get(from);
    if (piece && piece.type === 'p') {
        const targetRank = piece.color === 'w' ? '8' : '1';
        if (to[1] === targetRank) {
            state.pendingPromotion = { from, to };
            document.getElementById('promotion-modal').classList.remove('hidden');
            return;
        }
    }
    executeMove({ from, to });
}

function executeMove(moveObj) {
    const move = state.game.move(moveObj);
    if (!move) {
        state.selectedSquare = null;
        state.legalMovesForSelected = [];
        renderBoard();
        return false;
    }

    state.lastMove = move;
    state.selectedSquare = null;
    state.legalMovesForSelected = [];

    updateMoveHistory(move);
    renderBoard();
    updateStatus();

    if (state.game.game_over()) {
        endGame();
        return true;
    }

    // Ход ИИ
    if (state.game.turn() !== state.playerColor) {
        setTimeout(aiMove, 300);
    }

    return true;
}

// Превращение
document.querySelectorAll('.promo-piece').forEach(el => {
    el.addEventListener('click', () => {
        if (!state.pendingPromotion) return;
        const { from, to } = state.pendingPromotion;
        executeMove({ from, to, promotion: el.dataset.piece });
        state.pendingPromotion = null;
        document.getElementById('promotion-modal').classList.add('hidden');
    });
});

// ============================================================
// СТАТУС И ИСТОРИЯ
// ============================================================
function updateStatus() {
    const status = document.getElementById('status');
    if (state.game.in_checkmate()) status.textContent = 'Мат!';
    else if (state.game.in_draw()) status.textContent = 'Ничья';
    else if (state.game.in_check()) status.textContent = 'Шах!';
    else status.textContent = state.game.turn() === state.playerColor ? 'Ваш ход' : 'Ход компьютера...';

    document.getElementById('timer-top').classList.toggle('active',
        state.game.turn() !== state.playerColor);
    document.getElementById('timer-bottom').classList.toggle('active',
        state.game.turn() === state.playerColor);
}

function updateMoveHistory(move) {
    const history = document.getElementById('move-history');
    const moveNum = Math.ceil(state.game.history().length / 2);
    if (move.color === 'w') {
        history.innerHTML += `<div><b>${moveNum}.</b> ${move.san}</div>`;
    } else {
        const last = history.lastElementChild;
        if (last) last.innerHTML += ` ${move.san}`;
    }
    history.scrollTop = history.scrollHeight;
}

// ============================================================
// ТАЙМЕРЫ
// ============================================================
function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    updateTimerDisplay();
    state.timerInterval = setInterval(() => {
        if (state.game.game_over()) { clearInterval(state.timerInterval); return; }
        if (state.game.turn() === 'w') state.whiteTime--;
        else state.blackTime--;
        if (state.whiteTime <= 0 || state.blackTime <= 0) {
            clearInterval(state.timerInterval);
            endGame(true);
            return;
        }
        updateTimerDisplay();
    }, 1000);
}

function updateTimerDisplay() {
    const topTime = state.playerColor === 'w' ? state.blackTime : state.whiteTime;
    const bottomTime = state.playerColor === 'w' ? state.whiteTime : state.blackTime;
    document.getElementById('timer-top').textContent = formatTime(topTime);
    document.getElementById('timer-bottom').textContent = formatTime(bottomTime);
}

function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2,'0')}:${s.toString().padStart(2,'0')}`;
}

// ============================================================
// КОНЕЦ ИГРЫ
// ============================================================
function endGame(byTime = false) {
    if (state.timerInterval) clearInterval(state.timerInterval);
    const title = document.getElementById('gameover-title');
    const reason = document.getElementById('gameover-reason');

    if (byTime) {
        const playerLost = state.playerColor === 'w' ? state.whiteTime <= 0 : state.blackTime <= 0;
        title.textContent = playerLost ? 'Поражение' : 'Победа!';
        reason.textContent = 'Время вышло';
    } else if (state.game.in_checkmate()) {
        const playerLost = state.game.turn() === state.playerColor;
        title.textContent = playerLost ? 'Поражение' : 'Победа!';
        reason.textContent = 'Мат';
    } else if (state.game.in_stalemate()) {
        title.textContent = 'Ничья'; reason.textContent = 'Пат';
    } else {
        title.textContent = 'Ничья'; reason.textContent = '';
    }
    document.getElementById('gameover-modal').classList.remove('hidden');
}

// ============================================================
// ИИ
// ============================================================
const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

const PST = {
    p: [0,0,0,0,0,0,0,0,50,50,50,50,50,50,50,50,10,10,20,30,30,20,10,10,5,5,10,25,25,10,5,5,0,0,0,20,20,0,0,0,5,-5,-10,0,0,-10,-5,5,5,10,10,-20,-20,10,10,5,0,0,0,0,0,0,0,0],
    n: [-50,-40,-30,-30,-30,-30,-40,-50,-40,-20,0,0,0,0,-20,-40,-30,0,10,15,15,10,0,-30,-30,5,15,20,20,15,5,-30,-30,0,15,20,20,15,0,-30,-30,5,10,15,15,10,5,-30,-40,-20,0,5,5,0,-20,-40,-50,-40,-30,-30,-30,-30,-40,-50],
    b: [-20,-10,-10,-10,-10,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,10,10,5,0,-10,-10,5,5,10,10,5,5,-10,-10,0,10,10,10,10,0,-10,-10,10,10,10,10,10,10,-10,-10,5,0,0,0,0,5,-10,-20,-10,-10,-10,-10,-10,-10,-20],
    r: [0,0,0,0,0,0,0,0,5,10,10,10,10,10,10,5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,-5,0,0,0,0,0,0,-5,0,0,0,5,5,0,0,0],
    q: [-20,-10,-10,-5,-5,-10,-10,-20,-10,0,0,0,0,0,0,-10,-10,0,5,5,5,5,0,-10,-5,0,5,5,5,5,0,-5,0,0,5,5,5,5,0,-5,-10,5,5,5,5,5,0,-10,-10,0,5,0,0,0,0,-10,-20,-10,-10,-5,-5,-10,-10,-20],
    k: [-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-30,-40,-40,-50,-50,-40,-40,-30,-20,-30,-30,-40,-40,-30,-30,-20,-10,-20,-20,-20,-20,-20,-20,-10,20,20,0,0,0,0,20,20,20,30,10,0,0,10,30,20]
};

function evaluateBoard(game) {
    if (game.in_checkmate()) return game.turn() === 'w' ? -99999 : 99999;
    if (game.in_draw()) return 0;
    let score = 0;
    const board = game.board();
    for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
            const piece = board[r][f];
            if (piece) {
                let value = PIECE_VALUES[piece.type];
                const idx = piece.color === 'w' ? (r * 8 + f) : ((7 - r) * 8 + f);
                value += PST[piece.type][idx];
                score += piece.color === 'w' ? value : -value;
            }
        }
    }
    return score;
}

function minimax(game, depth, alpha, beta, maximizing) {
    if (depth === 0 || game.game_over()) {
        if (game.in_checkmate()) return maximizing ? -99999 : 99999;
        if (game.in_draw()) return 0;
        return evaluateBoard(game);
    }
    const moves = game.moves({ verbose: true });
    moves.sort((a, b) => (b.captured ? PIECE_VALUES[b.captured] : 0) - (a.captured ? PIECE_VALUES[a.captured] : 0));

    if (maximizing) {
        let best = -Infinity;
        for (const m of moves) {
            game.move(m);
            best = Math.max(best, minimax(game, depth - 1, alpha, beta, false));
            game.undo();
            alpha = Math.max(alpha, best);
            if (beta <= alpha) break;
        }
        return best;
    } else {
        let best = Infinity;
        for (const m of moves) {
            game.move(m);
            best = Math.min(best, minimax(game, depth - 1, alpha, beta, true));
            game.undo();
            beta = Math.min(beta, best);
            if (beta <= alpha) break;
        }
        return best;
    }
}

function getDepth() {
    switch(state.difficulty) {
        case 'easy': return 2;
        case 'medium': return 3;
        case 'hard': return 4;
        default: return 3;
    }
}

function aiMove() {
    if (state.game.game_over()) return;
    const depth = getDepth();
    const moves = state.game.moves({ verbose: true });
    const isMaximizing = state.game.turn() === 'w';

    let bestMove = null;
    let bestScore = isMaximizing ? -Infinity : Infinity;

    const shuffled = [...moves].sort(() => Math.random() - 0.5);
    for (const m of shuffled) {
        state.game.move(m);
        const score = minimax(state.game, depth - 1, -Infinity, Infinity, !isMaximizing);
        state.game.undo();
        if (isMaximizing ? score > bestScore : score < bestScore) {
            bestScore = score;
            bestMove = m;
        }
    }

    if (bestMove) {
        if (bestMove.flags.includes('p') && !bestMove.promotion) bestMove.promotion = 'q';
        executeMove(bestMove);
    }
}
