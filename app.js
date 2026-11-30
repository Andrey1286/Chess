document.addEventListener('DOMContentLoaded', function() {
// ============================================================
// SVG-ФИГУРЫ (Cburnett style, упрощённые)
// ============================================================
const PIECE_SVGS = {
    wK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#fff" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#fff"/><path d="M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0"/></g></svg>`,
    wQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zm16.5-4.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM41 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM16 8.5a2 2 0 1 1-4 0 2 2 0 1 1 4 0zM33 9a2 2 0 1 1-4 0 2 2 0 1 1 4 0z"/><path d="M9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15-5.5-16V25L7 14l2 12z" stroke-linecap="butt"/><path d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z" stroke-linecap="butt"/><path d="M11.5 30c3.5-1 18.5-1 22 0M12 33.5c6-1 15-1 21 0" fill="none"/><path d="M11 29.5s-.5 2-.5 3.5c0 0 0 1 .5 1.5M34 29.5s.5 2 .5 3.5c0 0 0 1-.5 1.5" fill="none"/></g></svg>`,
    wR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="#fff" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zm3-3v-4h21v4H12zm-1-22V9h4v2h5V9h5v2h5V9h4v5" stroke-linecap="butt"/><path d="M34 14l-3 3H14l-3-3"/><path d="M15 17v7h15v-7" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21m-20-4h19m-19-4h19m-18-4h17m-17-4h17M11 14h23" fill="none" stroke-linejoin="miter"/></g></svg>`,
    wB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#fff" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2z"/><path d="M15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke-linejoin="miter"/></g></svg>`,
    wN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#fff"/><path d="M24 18c.38 2.91-5.57 5.88-4 9 1.69 3.28 6.69 4.03 5.5 7.5-1.89 5.47-10.52 4.06-13.5 2-3-2-4.64-6.94-4.5-12.5.14-5.56 2.5-9 6-11 3.5-2 7.5-3 11 0" fill="#fff"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.43-9.75a.5 1.5 30 1 1-.87-.5.5 1.5 30 1 1 .87.5z" fill="#000" stroke="#000"/><path d="M24.55 10.4l-.45 1.4.5.15c3.15 1 5.51 2.49 5.79 8.75.29 6.26-3.44 9.48-5 11-1.55 1.51-4.76 3.34-4.79 4.75-.02 1.26 1.75 3.41 4.75 3.5 3-.09 4.72-1.85 5.25-3 .47-1.02 1.18-2 1.25-3 .08-1-.75-2-1-2.5-.25-.51.5-1 .5-2.5-.06-1.5-.49-2.45-1.75-3.5-.71-.59-1.41-1.07-2.25-1.25-.84-.18-1.69-.1-2.25.25-.56.35-.99.85-1.25 1.25-.32.5-.54 1-.56 1.75-.02.75.28 1.25.25 1.5-.03.25-.25.5-.25.5" fill="none"/></g></svg>`,
    wP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#fff" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    bK: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22.5 11.63V6" stroke-linejoin="miter"/><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1-2.5-3-2.5s-3 2.5-3 2.5c-1.5 3 3 10.5 3 10.5" fill="#000" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M11.5 37c5.5 3.5 15.5 3.5 21 0v-7s9-4.5 6-10.5c-4-6.5-13.5-3.5-16 4V27v-3.5c-3.5-7.5-13-10.5-16-4-3 6 5 10 5 10V37z" fill="#000"/><path d="M20 8h5" stroke-linejoin="miter"/><path d="M32 29.5s8.5-4 6.03-9.65C34.15 14 25 18 22.5 24.5l.01 2.1-.01-2.1C20 18 9.906 14 6.997 19.85c-2.497 5.65 4.853 9 4.853 9M11.5 30c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0m-21 3.5c5.5-3 15.5-3 21 0" stroke="#fff"/></g></svg>`,
    bQ: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#000" stroke="none"><circle cx="6" cy="12" r="2.75"/><circle cx="14" cy="9" r="2.75"/><circle cx="22.5" cy="8" r="2.75"/><circle cx="31" cy="9" r="2.75"/><circle cx="39" cy="12" r="2.75"/></g><path fill="#000" stroke-linecap="butt" d="M9 26c8.5-1.5 21-1.5 27 0l2.5-12.5L31 25l-.3-14.1-5.2 13.6-3-14.5-3 14.5-5.2-13.6L14 25 6.5 13.5 9 26z"/><path fill="#000" stroke-linecap="butt" d="M9 26c0 2 1.5 2 2.5 4 1 1.5 1 1 .5 3.5-1.5 1-1.5 2.5-1.5 2.5-1.5 1.5.5 2.5.5 2.5 6.5 1 16.5 1 23 0 0 0 1.5-1 0-2.5 0 0 .5-1.5-1-2.5-.5-2.5-.5-2 .5-3.5 1-2 2.5-2 2.5-4-8.5-1.5-18.5-1.5-27 0z"/><path fill="none" d="M11 38.5a35 35 1 0 0 23 0"/><path fill="none" stroke="#fff" d="M11 29a35 35 1 0 1 23 0M12.5 31.5h20M11.5 34.5a35 35 1 0 0 22 0M10.5 37.5a35 35 1 0 0 24 0"/></g></svg>`,
    bR: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 39h27v-3H9v3zm3.5-7l1.5-2.5h17l1.5 2.5h-20zm-.5 4v-4h21v4H12z" stroke-linecap="butt"/><path d="M14 29.5v-13h17v13H14z" stroke-linecap="butt" stroke-linejoin="miter"/><path d="M14 16.5L11 14h23l-3 2.5H14zM11 14V9h4v2h5V9h5v2h5V9h4v5H11z" stroke-linecap="butt"/><path d="M12 35.5h21m-20-4h19m-18-4h17m-17-4h17M11 14h23" fill="none" stroke="#fff" stroke-linejoin="miter"/></g></svg>`,
    bB: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><g fill="#000" stroke-linecap="butt"><path d="M9 36c3.39-.97 10.11.43 13.5-2 3.39 2.43 10.11 1.03 13.5 2 0 0 1.65.54 3 2-.68.97-1.65.99-3 .5-3.39-.97-10.11.46-13.5-1-3.39 1.46-10.11.03-13.5 1-1.354.49-2.323.47-3-.5 1.354-1.94 3-2 3-2zM15 32c2.5 2.5 12.5 2.5 15 0 .5-1.5 0-2 0-2 0-2.5-2.5-4-2.5-4 5.5-1.5 6-11.5-5-15.5-11 4-10.5 14-5 15.5 0 0-2.5 1.5-2.5 4 0 0-.5.5 0 2z"/><path d="M25 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0z"/></g><path d="M17.5 26h10M15 30h15m-7.5-14.5v5M20 18h5" stroke="#fff" stroke-linejoin="miter"/></g></svg>`,
    bN: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><g fill="none" fill-rule="evenodd" stroke="#000" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21" fill="#000"/><path d="M24 18c.38 2.91-5.57 5.88-4 9 1.69 3.28 6.69 4.03 5.5 7.5-1.89 5.47-10.52 4.06-13.5 2-3-2-4.64-6.94-4.5-12.5.14-5.56 2.5-9 6-11 3.5-2 7.5-3 11 0" fill="#000"/><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0zm5.43-9.75a.5 1.5 30 1 1-.87-.5.5 1.5 30 1 1 .87.5z" fill="#fff" stroke="#fff"/><path d="M24.55 10.4l-.45 1.4.5.15c3.15 1 5.51 2.49 5.79 8.75.29 6.26-3.44 9.48-5 11-1.55 1.51-4.76 3.34-4.79 4.75-.02 1.26 1.75 3.41 4.75 3.5 3-.09 4.72-1.85 5.25-3 .47-1.02 1.18-2 1.25-3 .08-1-.75-2-1-2.5-.25-.51.5-1 .5-2.5-.06-1.5-.49-2.45-1.75-3.5-.71-.59-1.41-1.07-2.25-1.25-.84-.18-1.69-.1-2.25.25-.56.35-.99.85-1.25 1.25-.32.5-.54 1-.56 1.75-.02.75.28 1.25.25 1.5-.03.25-.25.5-.25.5" fill="none" stroke="#fff"/></g></svg>`,
    bP: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 45 45"><path d="M22.5 9c-2.21 0-4 1.79-4 4 0 .89.29 1.71.78 2.38C17.33 16.5 16 18.59 16 21c0 2.03.94 3.84 2.41 5.03-3 1.06-7.41 5.55-7.41 13.47h23c0-7.92-4.41-12.41-7.41-13.47 1.47-1.19 2.41-3 2.41-5.03 0-2.41-1.33-4.5-3.28-5.62.49-.67.78-1.49.78-2.38 0-2.21-1.79-4-4-4z" fill="#000" stroke="#000" stroke-width="1.5" stroke-linecap="round"/></svg>`
};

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
    init() { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); },
    play(type) {
        if (!this.ctx) this.init();
        const ctx = this.ctx;
        const now = ctx.currentTime;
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
// КНИГА ДЕБЮТОВ
// ============================================================
const OPENING_BOOK = {
    'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1': ['e2e4', 'd2d4', 'g1f3', 'c2c4'],
    'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1': ['e7e5', 'c7c5', 'e7e6', 'd7d5'],
    'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq e6 0 2': ['g1f3', 'f2f4', 'd2d4'],
    'rnbqkbnr/pppppppp/8/8/3P4/8/PPP1PPPP/RNBQKBNR b KQkq d3 0 1': ['d7d5', 'g8f6', 'e7e6'],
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
    let side = state.side;
    if (side === 'random') side = Math.random() < 0.5 ? 'white' : 'black';
    state.playerColor = side === 'white' ? 'w' : 'b';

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
    renderBoard();
    updateStatus();
    startTimer();

    // Обновляем модалку превращения
    document.querySelectorAll('.promo-piece').forEach(el => {
        el.innerHTML = PIECE_SVGS[state.playerColor + el.dataset.piece.toUpperCase()];
    });

    if (state.playerColor === 'b') {
        setTimeout(aiMove, 500);
    }
}

// ============================================================
// РЕНДЕР ДОСКИ (с координатами внутри grid)
// ============================================================
function renderBoard() {
    const board = document.getElementById('board');
    board.innerHTML = '';

    const boardArray = state.game.board();

    // Определяем порядок координат
    const files = state.playerColor === 'w' ? 'abcdefgh' : 'hgfedcba';
    const ranks = state.playerColor === 'w' ? [1,2,3,4,5,6,7,8] : [8,7,6,5,4,3,2,1];

    // Рендерим клетки доски (8x8)
    for (let r = 0; r < 8; r++) {
        for (let f = 0; f < 8; f++) {
            const row = state.playerColor === 'w' ? r : 7 - r;
            const file = state.playerColor === 'w' ? f : 7 - f;
            const squareName = files[file] + ranks[row];

            const sq = document.createElement('div');
            sq.className = 'square ' + ((row + file) % 2 === 0 ? 'light' : 'dark');
            sq.dataset.square = squareName;
            sq.style.gridRow = (row + 1);
            sq.style.gridColumn = (file + 2);

            // Подсветки
            if (state.selectedSquare === squareName) sq.classList.add('selected');
            if (state.lastMove && (state.lastMove.from === squareName || state.lastMove.to === squareName)) {
                sq.classList.add('last-move');
            }

            const piece = boardArray[7 - row][file];
            if (piece && state.game.in_check() && piece.type === 'k' && piece.color === state.game.turn()) {
                sq.classList.add('check');
            }

            // Фигура (SVG)
            if (piece) {
                const pieceEl = document.createElement('div');
                pieceEl.className = 'piece';
                pieceEl.innerHTML = PIECE_SVGS[piece.color + piece.type.toUpperCase()];
                pieceEl.draggable = true;
                pieceEl.dataset.square = squareName;
                pieceEl.addEventListener('dragstart', onDragStart);
                sq.appendChild(pieceEl);
            }

            // Подсветка возможных ходов
            if (state.legalMovesForSelected.some(m => m.to === squareName)) {
                const marker = document.createElement('div');
                marker.className = piece ? 'capture-ring' : 'move-dot';
                sq.appendChild(marker);
            }

            sq.addEventListener('click', () => onSquareClick(squareName));
            sq.addEventListener('dragover', e => e.preventDefault());
            sq.addEventListener('drop', e => onDrop(e, squareName));

            board.appendChild(sq);
        }
    }

    // Рендерим координаты
    for (let i = 0; i < 8; i++) {
        // Файлы (внизу)
        const fileCoord = document.createElement('div');
        fileCoord.className = 'coord file';
        fileCoord.textContent = files[i];
        fileCoord.style.gridColumn = (i + 2);
        board.appendChild(fileCoord);

        // Ряды (слева)
        const rankCoord = document.createElement('div');
        rankCoord.className = 'coord rank';
        rankCoord.textContent = ranks[i];
        rankCoord.style.gridRow = (8 - i);
        board.appendChild(rankCoord);
    }
}

// ============================================================
// ВЗАИМОДЕЙСТВИЕ
// ============================================================
let dragFromSquare = null;

function onDragStart(e) {
    const fromSq = e.target.closest('.piece').dataset.square;
    const piece = state.game.get(fromSq);
    if (!piece || piece.color !== state.playerColor || state.game.turn() !== state.playerColor) {
        e.preventDefault();
        return;
    }
    dragFromSquare = fromSq;
    selectSquare(fromSq);
    e.dataTransfer.effectAllowed = 'move';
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

    if (state.selectedSquare && state.legalMovesForSelected.some(m => m.to === squareName)) {
        tryMove(state.selectedSquare, squareName);
        return;
    }

    if (piece && piece.color === state.playerColor && state.game.turn() === state.playerColor) {
        selectSquare(squareName);
    } else {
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

    if (state.game.game_over()) {
        endGame();
        return true;
    }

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
// УЛУЧШЕННЫЙ ИИ
// ============================================================
const PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };

// Piece-square tables
const PST = {
    p: [
         0,  0,  0,  0,  0,  0,  0,  0,
        50, 50, 50, 50, 50, 50, 50, 50,
        10, 10, 20, 30, 30, 20, 10, 10,
         5,  5, 10, 25, 25, 10,  5,  5,
         0,  0,  0, 20, 20,  0,  0,  0,
         5, -5,-10,  0,  0,-10, -5,  5,
         5, 10, 10,-20,-20, 10, 10,  5,
         0,  0,  0,  0,  0,  0,  0,  0
    ],
    n: [
        -50,-40,-30,-30,-30,-30,-40,-50,
        -40,-20,  0,  0,  0,  0,-20,-40,
        -30,  0, 10, 15, 15, 10,  0,-30,
        -30,  5, 15, 20, 20, 15,  5,-30,
        -30,  0, 15, 20, 20, 15,  0,-30,
        -30,  5, 10, 15, 15, 10,  5,-30,
        -40,-20,  0,  5,  5,  0,-20,-40,
        -50,-40,-30,-30,-30,-30,-40,-50
    ],
    b: [
        -20,-10,-10,-10,-10,-10,-10,-20,
        -10,  0,  0,  0,  0,  0,  0,-10,
        -10,  0,  5, 10, 10,  5,  0,-10,
        -10,  5,  5, 10, 10,  5,  5,-10,
        -10,  0, 10, 10, 10, 10,  0,-10,
        -10, 10, 10, 10, 10, 10, 10,-10,
        -10,  5,  0,  0,  0,  0,  5,-10,
        -20,-10,-10,-10,-10,-10,-10,-20
    ],
    r: [
         0,  0,  0,  0,  0,  0,  0,  0,
         5, 10, 10, 10, 10, 10, 10,  5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
        -5,  0,  0,  0,  0,  0,  0, -5,
         0,  0,  0,  5,  5,  0,  0,  0
    ],
    q: [
        -20,-10,-10, -5, -5,-10,-10,-20,
        -10,  0,  0,  0,  0,  0,  0,-10,
        -10,  0,  5,  5,  5,  5,  0,-10,
         -5,  0,  5,  5,  5,  5,  0, -5,
          0,  0,  5,  5,  5,  5,  0, -5,
        -10,  5,  5,  5,  5,  5,  0,-10,
        -10,  0,  5,  0,  0,  0,  0,-10,
        -20,-10,-10, -5, -5,-10,-10,-20
    ],
    k: [
        -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30,
        -30,-40,-40,-50,-50,-40,-40,-30,
        -20,-30,-30,-40,-40,-30,-30,-20,
        -10,-20,-20,-20,-20,-20,-20,-10,
         20, 20,  0,  0,  0,  0, 20, 20,
         20, 30, 10,  0,  0, 10, 30, 20
    ]
};

function squareToIndex(square) {
    const file = 'abcdefgh'.indexOf(square[0]);
    const rank = parseInt(square[1]) - 1;
    return (7 - rank) * 8 + file;
}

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

function quiescence(game, alpha, beta, maximizing) {
    const standPat = evaluateBoard(game);

    if (maximizing) {
        if (standPat >= beta) return beta;
        if (standPat > alpha) alpha = standPat;
    } else {
        if (standPat <= alpha) return alpha;
        if (standPat < beta) beta = standPat;
    }

    const moves = game.moves({ verbose: true }).filter(m => m.captured || m.promotion);
    moves.sort((a, b) => {
        const va = a.captured ? PIECE_VALUES[a.captured] : 0;
        const vb = b.captured ? PIECE_VALUES[b.captured] : 0;
        return vb - va;
    });

    for (const move of moves) {
        game.move(move);
        const score = quiescence(game, alpha, beta, !maximizing);
        game.undo();

        if (maximizing) {
            if (score > alpha) alpha = score;
            if (alpha >= beta) return beta;
        } else {
            if (score < beta) beta = score;
            if (beta <= alpha) return alpha;
        }
    }

    return alpha;
}

function minimax(game, depth, alpha, beta, maximizing) {
    if (depth === 0 || game.game_over()) {
        if (game.in_checkmate()) return maximizing ? -99999 : 99999;
        if (game.in_draw()) return 0;
        return quiescence(game, alpha, beta, maximizing);
    }

    const moves = game.moves({ verbose: true });
    
    // Сортировка: взятия первыми (MVV-LVA)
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

function getDepthForDifficulty() {
    switch(state.difficulty) {
        case 'easy': return 2;
        case 'medium': return 3;
        case 'hard': return 4;
        default: return 3;
    }
}

function aiMove() {
    if (state.game.game_over()) return;

    // Проверяем книгу дебютов
    const fen = state.game.fen();
    if (OPENING_BOOK[fen]) {
        const bookMoves = OPENING_BOOK[fen];
        const randomMove = bookMoves[Math.floor(Math.random() * bookMoves.length)];
        const from = randomMove.slice(0, 2);
        const to = randomMove.slice(2, 4);
        
        // Проверяем, есть ли превращение
        const piece = state.game.get(from);
        if (piece && piece.type === 'p') {
            const targetRank = piece.color === 'w' ? '8' : '1';
            if (to[1] === targetRank) {
                executeMove({ from, to, promotion: 'q' });
                return;
            }
        }
        executeMove({ from, to });
        return;
    }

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
});
