// ============================================================
// СОСТОЯНИЕ ПРИЛОЖЕНИЯ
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
// ЗВУКИ (Lichess-style)
// ============================================================
const Sounds = {
    ctx: null,
    init() {
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    },
    play(type) {
        if (!this.ctx) this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;

        // Простые синтезированные звуки в стиле Lichess
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        switch(type) {
            case 'move':
                osc.frequency.setValueAtTime(420, now);
                osc.frequency.exponentialRampToValueAtTime(280, now + 0.08);
                gain.gain.setValueAtTime(0.15, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
                osc.start(now); osc.stop(now + 0.1);
                break;
            case 'capture':
                osc.frequency.setValueAtTime(300, now);
                osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
                gain.gain.setValueAtTime(0.25, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
                osc.type = 'triangle';
                osc.start(now); osc.stop(now + 0.18);
                break;
            case 'check':
                osc.frequency.setValueAtTime(600, now);
                osc.frequency.setValueAtTime(800, now + 0.1);
                gain.gain.setValueAtTime(0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
                osc.start(now); osc.stop(now + 0.25);
                break;
            case 'castle':
                osc.frequency.setValueAtTime(350, now);
                osc.frequency.setValueAtTime(500, now + 0.1);
                gain.gain.setValueAtTime(0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
                osc.start(now); osc.stop(now + 0.2);
                break;
            case 'promote':
                osc.frequency.setValueAtTime(500, now);
                osc.frequency.exponentialRampToValueAtTime(900, now + 0.2);
                gain.gain.setValueAtTime(0.2, now);
                gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
                osc.start(now); osc.stop(now + 0.3);
                break;
            case 'gameEnd':
                [400, 500, 600, 800].forEach((f, i) => {
                    const o = ctx.createOscillator();
                    const g = ctx.createGain();
                    o.connect(g); g.connect(ctx.destination);
                    o.frequency.value = f;
                    g.gain.setValueAtTime(0.15, now + i*0.15);
                    g.gain.exponentialRampToValueAtTime(0.001, now + i*0.15 + 0.3);
                    o.start(now + i*0.15); o.stop(now + i*0.15 + 0.3);
                });
                return;
        }
    }
};

// ============================================================
// МЕНЮ — выбор карточек
// ============================================================
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const group = card.dataset.group;
        document.querySelectorAll(`.card[data-group="${group}"]`)
            .forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
        state[group] = card.dataset.value;
    });
});

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('back-btn').addEventListener('click', () => {
    if (state.timerInterval) clearInterval(state.timerInterval);
    document.getElementById('menu-screen').classList.add('active');
    document.getElementById('game-screen').classList.remove('active');
});

// ============================================================
// СТАРТ ИГРЫ
// ============================================================
function startGame() {
    // Определяем сторону игрока
    let side = state.side;
    if (side === 'random') side = Math.random() < 0.5 ? 'white' : 'black';
    state.playerColor = side === 'white' ? 'w' : 'b';

    // Таймеры
    state.whiteTime = state.time * 60;
    state.blackTime = state.time * 60;

    // Новая игра
    state.game = new Chess();
    state.selectedSquare = null;
    state.legalMovesForSelected = [];
    state.lastMove = null;

    // Переключаем экраны
    document.getElementById('menu-screen').classList.remove('active');
    document.getElementById('game-screen').classList.add('active');

    // Настраиваем доску
    const board = document.getElementById('board');
    board.className = 'board theme-' + state.theme;
    renderBoard();
    renderCoords();
    updateStatus();
    startTimer();

    // Если игрок чёрными — ИИ ходит первым
    if (state.playerColor === 'b') {
        setTimeout(aiMove, 500);
    }
}

// ============================================================
// РЕНДЕР ДОСКИ
// ============================================================
function renderBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';

    const boardArray = state.game.board(); // 8x8 массив, [0] = 8-я горизонталь (чёрные)

    for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
            // Если игрок чёрными — зеркалим доску
            const row = state.playerColor === 'w' ? r : 7 - r;
            const file = state.playerColor === 'w' ? f : 7 - f;

            const sq = document.createElement('div');
            const squareName = chess.squareToAlgebraic(file, 7 - row);
            sq.className = 'square ' + ((row + file) % 2 === 0 ? 'light' : 'dark');
            sq.dataset.square = squareName;

            // Подсветки
            if (state.selectedSquare === squareName) sq.classList.add('selected');
            if (state.lastMove && (state.lastMove.from === squareName || state.lastMove.to === squareName)) {
                sq.classList.add('last-move');
            }
            if (state.game.in_check() && boardArray[7 - row][file] &&
                boardArray[7 - row][file].type === 'k' &&
                boardArray[7 - row][file].color === state.game.turn()) {
                sq.classList.add('check');
            }

            // Фигура
            const piece = boardArray[7 - row][file];
            if (piece) {
                const pieceEl = document.createElement('span');
                pieceEl.className = 'piece';
                pieceEl.textContent = getPieceUnicode(piece);
                pieceEl.draggable = true;
                pieceEl.dataset.square = squareName;

                // Drag events
                pieceEl.addEventListener('dragstart', onDragStart);
                sq.appendChild(pieceEl);
            }

            // Подсветка возможных ходов
            if (state.legalMovesForSelected.some(m => m.to === squareName)) {
                const marker = document.createElement('div');
                marker.className = piece ? 'capture-ring' : 'move-dot';
                sq.appendChild(marker);
            }

            // Клик и drop
            sq.addEventListener('click', () => onSquareClick(squareName));
            sq.addEventListener('dragover', e => e.preventDefault());
            sq.addEventListener('drop', e => onDrop(e, squareName));

            board.appendChild(sq);
        }
    }
}

function getPieceUnicode(piece) {
    const map = {
        'w': { k: '♔', q: '♕', r: '♖', b: '♗', n: '♘', p: '♙' },
        'b': { k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟' },
    };
    return map[piece.color][piece.type];
}

// Простая утилита: file (0-7) + rank (0-7, 0=1-я) → "e2"
const chess = {
    squareToAlgebraic(file, rank) {
        return 'abcdefgh'[file] + (rank + 1);
    },
    algebraicToSquare(sq) {
        return { file: 'abcdefgh'.indexOf(sq[0]), rank: parseInt(sq[1]) - 1 };
    }
};

function renderCoords() {
    const files = document.getElementById('files-bottom');
    const ranks = document.getElementById('ranks-left');
    files.innerHTML = '';
    ranks.innerHTML = '';

    const fileLetters = state.playerColor === 'w' ? 'abcdefgh' : 'hgfedcba';
    const rankNumbers = state.playerColor === 'w' ? [1,2,3,4,5,6,7,8] : [8,7,6,5,4,3,2,1];

    for (const l of fileLetters) {
        const el = document.createElement('span');
        el.textContent = l;
        files.appendChild(el);
    }
    for (const n of rankNumbers) {
        const el = document.createElement('span');
        el.textContent = n;
        ranks.appendChild(el);
    }
}

// ============================================================
// ВЗАИМОДЕЙСТВИЕ: клик и перетаскивание
// ============================================================
let dragFromSquare = null;

function onDragStart(e) {
    const fromSq = e.target.dataset.square;
    const piece = state.game.get(fromSq);
    if (!piece || piece.color !== state.playerColor || state.game.turn() !== state.playerColor) {
        e.preventDefault();
        return;
    }
    dragFromSquare = fromSq;
    selectSquare(fromSq);
    e.dataTransfer.effectAllowed = 'move';
    // Хак для Firefox
    setTimeout(() => e.target.style.opacity = '0.4', 0);
}

function onDrop(e, toSq) {
    e.preventDefault();
    if (!dragFromSquare) return;
    tryMove(dragFromSquare, toSq);
    dragFromSquare = null;
}

function onSquareClick(squareName) {
    const piece = state.game.get(squareName);

    // Если уже выбрана фигура и кликнули на возможный ход — делаем ход
    if (state.selectedSquare && state.legalMovesForSelected.some(m => m.to === squareName)) {
        tryMove(state.selectedSquare, squareName);
        return;
    }

    // Если кликнули на свою фигуру — выбираем её
    if (piece && piece.color === state.playerColor && state.game.turn() === state.playerColor) {
        selectSquare(squareName);
    } else {
        // Снимаем выделение
        state.selectedSquare = null;
        state.legalMovesForSelected = [];
        renderBoard();
    }
}

function selectSquare(squareName) {
    state.selectedSquare = squareName;
    state.legalMovesForSelected = state.game.moves({ square: squareName, verbose: true });
    renderBoard();
}

function tryMove(from, to) {
    // Проверяем, является ли ход превращением пешки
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

    // Звук
    if (move.promotion) Sounds.play('promote');
    else if (move.flags.includes('k') || move.flags.includes('q')) Sounds.play('castle');
    else if (move.captured) Sounds.play('capture');
    else Sounds.play('move');

    if (state.game.in_check()) Sounds.play('check');

    updateMoveHistory(move);
    renderBoard();
    updateStatus();

    // Проверка конца игры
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

// Превращение пешки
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
// ИСТОРИЯ ХОДОВ И СТАТУС
// ============================================================
function updateMoveHistory(move) {
    const history = document.getElementById('move-history');
    const moveNum = Math.ceil(state.game.history().length / 2);
    const notation = move.san;
    const isWhite = move.color === 'w';

    if (isWhite) {
        history.innerHTML += `<div><b>${moveNum}.</b> ${notation}</div>`;
    } else {
        const last = history.lastElementChild;
        if (last) last.innerHTML += ` ${notation}`;
    }
    history.scrollTop = history.scrollHeight;
}

function updateStatus() {
    const status = document.getElementById('status');
    if (state.game.in_checkmate()) {
        status.textContent = 'Мат!';
    } else if (state.game.in_draw()) {
        status.textContent = 'Ничья';
    } else if (state.game.in_check()) {
        status.textContent = 'Шах!';
    } else {
        status.textContent = state.game.turn() === state.playerColor ? 'Ваш ход' : 'Ход компьютера...';
    }

    // Таймеры — активный подсветить
    document.getElementById('timer-top').classList.toggle('active',
        (state.playerColor === 'w' ? state.game.turn() === 'b' : state.game.turn() === 'w'));
    document.getElementById('timer-bottom').classList.toggle('active',
        (state.playerColor === 'w' ? state.game.turn() === 'w' : state.game.turn() === 'b'));
}

// ============================================================
// ТАЙМЕРЫ
// ============================================================
function startTimer() {
    if (state.timerInterval) clearInterval(state.timerInterval);
    updateTimerDisplay();

    state.timerInterval = setInterval(() => {
        if (state.game.game_over()) {
            clearInterval(state.timerInterval);
            return;
        }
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
    Sounds.play('gameEnd');

    const modal = document.getElementById('gameover-modal');
    const title = document.getElementById('gameover-title');
    const reason = document.getElementById('gameover-reason');

    let result;
    if (byTime) {
        result = state.whiteTime <= 0
            ? (state.playerColor === 'w' ? 'Поражение' : 'Победа!')
            : (state.playerColor === 'w' ? 'Победа!' : 'Поражение');
        reason.textContent = 'Время вышло';
    } else if (state.game.in_checkmate()) {
        const winner = state.game.turn() === 'w' ? 'Чёрные' : 'Белые';
        result = (winner === 'Белые' && state.playerColor === 'w') ||
                 (winner === 'Чёрные' && state.playerColor === 'b') ? 'Победа!' : 'Поражение';
        reason.textContent = `Мат ${winner === 'Белые' ? 'белым' : 'чёрным'}`;
    } else if (state.game.in_stalemate()) {
        result = 'Ничья'; reason.textContent = 'Пат';
    } else if (state.game.in_threefold_repetition()) {
        result = 'Ничья'; reason.textContent = 'Трёхкратное повторение';
    } else if (state.game.insufficient_material()) {
        result = 'Ничья'; reason.textContent = 'Недостаточно материала';
    } else {
        result = 'Ничья'; reason.textContent = '';
    }

    title.textContent = result;
    modal.classList.remove('hidden');
}

document.getElementById('gameover-new').addEventListener('click', () => {
    document.getElementById('gameover-modal').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('active');
    document.getElementById('menu-screen').classList.add('active');
});

// ============================================================
// ИИ — базовый (будем улучшать)
// ============================================================
const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

function getDepthForDifficulty() {
    switch(state.difficulty) {
        case 'easy': return 1;
        case 'medium': return 2;
        case 'hard': return 3;
        default: return 2;
    }
}

function evaluateBoard(game) {
    let score = 0;
    const board = game.board();
    for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
            const p = board[r][f];
            if (p) {
                const val = PIECE_VALUES[p.type];
                score += p.color === 'w' ? val : -val;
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
    // Сортировка: взятия первыми (простая эвристика)
    moves.sort((a, b) => {
        const va = a.captured ? PIECE_VALUES[a.captured] : 0;
        const vb = b.captured ? PIECE_VALUES[b.captured] : 0;
        return vb - va;
    });

    if (maximizing) {
        let best = -Infinity;
        for (const m of moves) {
            game.move(m);
            const score = minimax(game, depth - 1, alpha, beta, false);
            game.undo();
            best = Math.max(best, score);
            alpha = Math.max(alpha, score);
            if (beta <= alpha) break;
        }
        return best;
    } else {
        let best = Infinity;
        for (const m of moves) {
            game.move(m);
            const score = minimax(game, depth - 1, alpha, beta, true);
            game.undo();
            best = Math.min(best, score);
            beta = Math.min(beta, score);
            if (beta <= alpha) break;
        }
        return best;
    }
}

function aiMove() {
    if (state.game.game_over()) return;

    const depth = getDepthForDifficulty();
    const moves = state.game.moves({ verbose: true });
    const isMaximizing = state.game.turn() === 'w';

    let bestMove = null;
    let bestScore = isMaximizing ? -Infinity : Infinity;

    // Перемешиваем для разнообразия при равной оценке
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
        // Автопревращение в ферзя для ИИ
        if (bestMove.promotion === undefined && bestMove.flags.includes('p')) {
            bestMove.promotion = 'q';
        }
        executeMove(bestMove);
    }
}
