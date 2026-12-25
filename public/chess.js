/* Полноценный шахматный движок для «кулебяки»: генерация легальных ходов (рокировка, взятие на проходе, превращение, шах, мат, пат, ничья), SAN-нотация и бот-минимакс. */
(function (global) {
  'use strict';

  var START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  var KNIGHT_D = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  var BISHOP_D = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  var ROOK_D = [[-1, 0], [1, 0], [0, -1], [0, 1]];
  var KING_D = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var PIECE_VALUES = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  var PROMOTIONS = ['Q', 'R', 'B', 'N'];

  function squareName(i) {
    return 'abcdefgh'[i & 7] + String(8 - (i >> 3));
  }

  function squareIndex(name) {
    var c = 'abcdefgh'.indexOf(name[0]);
    var r = 8 - parseInt(name[1], 10);
    return r * 8 + c;
  }

  function isWhitePiece(p) {
    return !!p && p === p.toUpperCase();
  }

  function isEnemy(p, white) {
    return !!p && (p === p.toUpperCase()) !== white;
  }

  function parseFEN(fen) {
    var parts = String(fen || START_FEN).trim().split(/\s+/);
    var board = new Array(64).fill(null);
    var r = 0;
    var c = 0;
    for (var i = 0; i < parts[0].length; i += 1) {
      var ch = parts[0][i];
      if (ch === '/') { r += 1; c = 0; continue; }
      if (ch >= '1' && ch <= '8') { c += Number(ch); continue; }
      board[r * 8 + c] = ch;
      c += 1;
    }
    var castling = { K: false, Q: false, k: false, q: false };
    if (parts[2] && parts[2] !== '-') {
      for (var j = 0; j < parts[2].length; j += 1) {
        if (parts[2][j] in castling) castling[parts[2][j]] = true;
      }
    }
    var ep = null;
    if (parts[3] && parts[3] !== '-') ep = squareIndex(parts[3]);
    return {
      board: board,
      turn: parts[1] === 'b' ? 'b' : 'w',
      castling: castling,
      ep: ep,
      halfmove: parts[4] ? Number(parts[4]) : 0,
      fullmove: parts[5] ? Number(parts[5]) : 1,
    };
  }

  function initialState() {
    return parseFEN(START_FEN);
  }

  function toFEN(state) {
    var rows = [];
    for (var r = 0; r < 8; r += 1) {
      var row = '';
      var empty = 0;
      for (var c = 0; c < 8; c += 1) {
        var p = state.board[r * 8 + c];
        if (!p) { empty += 1; continue; }
        if (empty) { row += String(empty); empty = 0; }
        row += p;
      }
      if (empty) row += String(empty);
      rows.push(row);
    }
    var cast = '';
    if (state.castling.K) cast += 'K';
    if (state.castling.Q) cast += 'Q';
    if (state.castling.k) cast += 'k';
    if (state.castling.q) cast += 'q';
    if (!cast) cast = '-';
    return rows.join('/') + ' ' + state.turn + ' ' + cast + ' ' + (state.ep === null || state.ep === undefined ? '-' : squareName(state.ep)) + ' ' + (state.halfmove || 0) + ' ' + (state.fullmove || 1);
  }

  function findKing(board, white) {
    var king = white ? 'K' : 'k';
    for (var i = 0; i < 64; i += 1) if (board[i] === king) return i;
    return -1;
  }

  function isAttacked(state, sq, byWhite) {
    if (sq < 0) return false;
    var b = state.board;
    var r = sq >> 3;
    var c = sq & 7;
    var pr = byWhite ? r + 1 : r - 1;
    if (pr >= 0 && pr < 8) {
      var pawn = byWhite ? 'P' : 'p';
      if (c > 0 && b[pr * 8 + c - 1] === pawn) return true;
      if (c < 7 && b[pr * 8 + c + 1] === pawn) return true;
    }
    var knight = byWhite ? 'N' : 'n';
    for (var k = 0; k < 8; k += 1) {
      var nr = r + KNIGHT_D[k][0];
      var nc = c + KNIGHT_D[k][1];
      if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr * 8 + nc] === knight) return true;
    }
    var king = byWhite ? 'K' : 'k';
    for (var kd = 0; kd < 8; kd += 1) {
      var kr = r + KING_D[kd][0];
      var kc = c + KING_D[kd][1];
      if (kr >= 0 && kr < 8 && kc >= 0 && kc < 8 && b[kr * 8 + kc] === king) return true;
    }
    var rook = byWhite ? 'R' : 'r';
    var bishop = byWhite ? 'B' : 'b';
    var queen = byWhite ? 'Q' : 'q';
    for (var rd = 0; rd < 4; rd += 1) {
      var rr = r + ROOK_D[rd][0];
      var rc = c + ROOK_D[rd][1];
      while (rr >= 0 && rr < 8 && rc >= 0 && rc < 8) {
        var rp = b[rr * 8 + rc];
        if (rp) {
          if (rp === rook || rp === queen) return true;
          break;
        }
        rr += ROOK_D[rd][0];
        rc += ROOK_D[rd][1];
      }
    }
    for (var bd = 0; bd < 4; bd += 1) {
      var br = r + BISHOP_D[bd][0];
      var bc = c + BISHOP_D[bd][1];
      while (br >= 0 && br < 8 && bc >= 0 && bc < 8) {
        var bp = b[br * 8 + bc];
        if (bp) {
          if (bp === bishop || bp === queen) return true;
          break;
        }
        br += BISHOP_D[bd][0];
        bc += BISHOP_D[bd][1];
      }
    }
    return false;
  }

  function inCheck(state, white) {
    var color = typeof white === 'boolean' ? white : state.turn === 'w';
    return isAttacked(state, findKing(state.board, color), !color);
  }

  function pseudoMoves(state) {
    var moves = [];
    var b = state.board;
    var white = state.turn === 'w';
    for (var from = 0; from < 64; from += 1) {
      var p = b[from];
      if (!p || isWhitePiece(p) !== white) continue;
      var r = from >> 3;
      var c = from & 7;
      var type = p.toUpperCase();
      if (type === 'P') {
        var dir = white ? -1 : 1;
        var startRow = white ? 6 : 1;
        var promoRow = white ? 0 : 7;
        var r1 = r + dir;
        if (r1 >= 0 && r1 < 8) {
          var one = r1 * 8 + c;
          if (!b[one]) {
            if (r1 === promoRow) {
              for (var pi = 0; pi < 4; pi += 1) moves.push({ from: from, to: one, piece: p, captured: null, capturedSquare: null, promotion: PROMOTIONS[pi], castle: null, double: false });
            } else {
              moves.push({ from: from, to: one, piece: p, captured: null, capturedSquare: null, promotion: null, castle: null, double: false });
              if (r === startRow) {
                var two = (r + 2 * dir) * 8 + c;
                if (!b[two]) moves.push({ from: from, to: two, piece: p, captured: null, capturedSquare: null, promotion: null, castle: null, double: true });
              }
            }
          }
          for (var dc = -1; dc <= 1; dc += 2) {
            var cc = c + dc;
            if (cc < 0 || cc > 7) continue;
            var to = r1 * 8 + cc;
            var target = b[to];
            if (target && isEnemy(target, white)) {
              if (r1 === promoRow) {
                for (var pj = 0; pj < 4; pj += 1) moves.push({ from: from, to: to, piece: p, captured: target, capturedSquare: to, promotion: PROMOTIONS[pj], castle: null, double: false });
              } else {
                moves.push({ from: from, to: to, piece: p, captured: target, capturedSquare: to, promotion: null, castle: null, double: false });
              }
            } else if (!target && state.ep === to) {
              var capSq = to + (white ? 8 : -8);
              if (b[capSq] && isEnemy(b[capSq], white)) {
                moves.push({ from: from, to: to, piece: p, captured: b[capSq], capturedSquare: capSq, promotion: null, castle: null, double: false });
              }
            }
          }
        }
        continue;
      }
      if (type === 'N' || type === 'K') {
        var deltas = type === 'N' ? KNIGHT_D : KING_D;
        for (var d = 0; d < deltas.length; d += 1) {
          var nr = r + deltas[d][0];
          var nc = c + deltas[d][1];
          if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;
          var nto = nr * 8 + nc;
          var nt = b[nto];
          if (!nt || isEnemy(nt, white)) moves.push({ from: from, to: nto, piece: p, captured: nt || null, capturedSquare: nt ? nto : null, promotion: null, castle: null, double: false });
        }
        if (type === 'K') {
          var enemyWhite = !white;
          if (white && from === 60 && !isAttacked(state, 60, enemyWhite)) {
            if (state.castling.K && !b[61] && !b[62] && b[63] === 'R' && !isAttacked(state, 61, enemyWhite) && !isAttacked(state, 62, enemyWhite)) {
              moves.push({ from: 60, to: 62, piece: p, captured: null, capturedSquare: null, promotion: null, castle: 'K', double: false });
            }
            if (state.castling.Q && !b[59] && !b[58] && !b[57] && b[56] === 'R' && !isAttacked(state, 59, enemyWhite) && !isAttacked(state, 58, enemyWhite)) {
              moves.push({ from: 60, to: 58, piece: p, captured: null, capturedSquare: null, promotion: null, castle: 'Q', double: false });
            }
          } else if (!white && from === 4 && !isAttacked(state, 4, enemyWhite)) {
            if (state.castling.k && !b[5] && !b[6] && b[7] === 'r' && !isAttacked(state, 5, enemyWhite) && !isAttacked(state, 6, enemyWhite)) {
              moves.push({ from: 4, to: 6, piece: p, captured: null, capturedSquare: null, promotion: null, castle: 'K', double: false });
            }
            if (state.castling.q && !b[3] && !b[2] && !b[1] && b[0] === 'r' && !isAttacked(state, 3, enemyWhite) && !isAttacked(state, 2, enemyWhite)) {
              moves.push({ from: 4, to: 2, piece: p, captured: null, capturedSquare: null, promotion: null, castle: 'Q', double: false });
            }
          }
        }
        continue;
      }
      var slideDirs = type === 'B' ? BISHOP_D : type === 'R' ? ROOK_D : KING_D;
      for (var sd = 0; sd < slideDirs.length; sd += 1) {
        var sr = r + slideDirs[sd][0];
        var sc = c + slideDirs[sd][1];
        while (sr >= 0 && sr < 8 && sc >= 0 && sc < 8) {
          var sto = sr * 8 + sc;
          var st = b[sto];
          if (!st) {
            moves.push({ from: from, to: sto, piece: p, captured: null, capturedSquare: null, promotion: null, castle: null, double: false });
          } else {
            if (isEnemy(st, white)) moves.push({ from: from, to: sto, piece: p, captured: st, capturedSquare: sto, promotion: null, castle: null, double: false });
            break;
          }
          sr += slideDirs[sd][0];
          sc += slideDirs[sd][1];
        }
      }
    }
    return moves;
  }

  function makeMove(state, move) {
    var b = state.board.slice();
    var white = state.turn === 'w';
    var cs = { K: state.castling.K, Q: state.castling.Q, k: state.castling.k, q: state.castling.q };
    var piece = b[move.from];
    if (!piece) return null;
    var type = piece.toUpperCase();
    b[move.from] = null;
    if (move.castle === 'K') {
      if (white) { b[63] = null; b[61] = 'R'; } else { b[7] = null; b[5] = 'r'; }
    } else if (move.castle === 'Q') {
      if (white) { b[56] = null; b[59] = 'R'; } else { b[0] = null; b[3] = 'r'; }
    }
    if (move.capturedSquare !== null && move.capturedSquare !== undefined) b[move.capturedSquare] = null;
    var placed = piece;
    if (move.promotion) placed = white ? move.promotion.toUpperCase() : move.promotion.toLowerCase();
    b[move.to] = placed;
    if (type === 'K') {
      if (white) { cs.K = false; cs.Q = false; } else { cs.k = false; cs.q = false; }
    }
    if (move.from === 63 || move.to === 63) cs.K = false;
    if (move.from === 56 || move.to === 56) cs.Q = false;
    if (move.from === 7 || move.to === 7) cs.k = false;
    if (move.from === 0 || move.to === 0) cs.q = false;
    var ep = null;
    if (type === 'P' && move.double) ep = (move.from + move.to) / 2;
    var halfmove = type === 'P' || move.captured ? 0 : state.halfmove + 1;
    return {
      board: b,
      turn: white ? 'b' : 'w',
      castling: cs,
      ep: ep,
      halfmove: halfmove,
      fullmove: state.fullmove + (white ? 0 : 1),
    };
  }

  function generateLegalMoves(state, fromFilter) {
    var pseudo = pseudoMoves(state);
    var movingWhite = state.turn === 'w';
    var legal = [];
    for (var i = 0; i < pseudo.length; i += 1) {
      var m = pseudo[i];
      if (fromFilter !== undefined && m.from !== fromFilter) continue;
      var next = makeMove(state, m);
      if (!inCheck(next, movingWhite)) legal.push(m);
    }
    return legal;
  }

  function insufficientMaterial(state) {
    var minors = [];
    var b = state.board;
    for (var i = 0; i < 64; i += 1) {
      var p = b[i];
      if (!p) continue;
      var t = p.toUpperCase();
      if (t === 'K') continue;
      if (t === 'N' || t === 'B') { minors.push({ t: t, i: i, white: isWhitePiece(p) }); continue; }
      return false;
    }
    if (!minors.length) return true;
    if (minors.length === 1) return true;
    if (minors.length === 2 && minors[0].t === 'B' && minors[1].t === 'B' && minors[0].white !== minors[1].white) {
      var s1 = ((minors[0].i >> 3) + (minors[0].i & 7)) % 2;
      var s2 = ((minors[1].i >> 3) + (minors[1].i & 7)) % 2;
      return s1 === s2;
    }
    return false;
  }

  function gameStatus(state) {
    var legal = generateLegalMoves(state);
    var check = inCheck(state, state.turn === 'w');
    if (!legal.length) {
      if (check) return { over: true, reason: 'checkmate', winner: state.turn === 'w' ? 'b' : 'w', check: true };
      return { over: true, reason: 'stalemate', winner: null, check: false };
    }
    if (state.halfmove >= 100) return { over: true, reason: 'fifty', winner: null, check: check };
    if (insufficientMaterial(state)) return { over: true, reason: 'material', winner: null, check: check };
    return { over: false, reason: 'playing', winner: null, check: check };
  }

  function toSAN(state, move) {
    var legal = generateLegalMoves(state);
    var piece = state.board[move.from];
    var type = piece.toUpperCase();
    var san;
    if (move.castle) {
      san = move.castle === 'K' ? 'O-O' : 'O-O-O';
    } else if (type === 'P') {
      san = (move.captured ? 'abcdefgh'[move.from & 7] + 'x' : '') + squareName(move.to);
      if (move.promotion) san += '=' + move.promotion.toUpperCase();
    } else {
      var dis = '';
      var alts = [];
      for (var i = 0; i < legal.length; i += 1) {
        var x = legal[i];
        if (x.to === move.to && x.from !== move.from && state.board[x.from] && state.board[x.from].toUpperCase() === type) alts.push(x);
      }
      if (alts.length) {
        var sameFile = false;
        var sameRank = false;
        for (var j = 0; j < alts.length; j += 1) {
          if ((alts[j].from & 7) === (move.from & 7)) sameFile = true;
          if ((alts[j].from >> 3) === (move.from >> 3)) sameRank = true;
        }
        if (!sameFile) dis = 'abcdefgh'[move.from & 7];
        else if (!sameRank) dis = String(8 - (move.from >> 3));
        else dis = squareName(move.from);
      }
      san = type + dis + (move.captured ? 'x' : '') + squareName(move.to);
    }
    var next = makeMove(state, move);
    var oppLegal = generateLegalMoves(next);
    if (inCheck(next, next.turn === 'w')) san += oppLegal.length ? '+' : '#';
    return san;
  }

  function evaluate(state) {
    var score = 0;
    var b = state.board;
    for (var i = 0; i < 64; i += 1) {
      var p = b[i];
      if (!p) continue;
      var t = p.toLowerCase();
      var white = isWhitePiece(p);
      var r = i >> 3;
      var c = i & 7;
      var val = PIECE_VALUES[t];
      var bonus = 0;
      var centerDist = Math.abs(r - 3.5) + Math.abs(c - 3.5);
      if (t === 'p') {
        var adv = white ? 6 - r : r - 1;
        bonus = adv * 10 + (c >= 2 && c <= 5 ? 8 : 0);
      } else if (t === 'n' || t === 'b') {
        bonus = Math.round((7 - centerDist) * 7);
      } else if (t === 'r') {
        bonus = Math.round((7 - centerDist) * 2);
      } else if (t === 'q') {
        bonus = Math.round((7 - centerDist) * 1.5);
      } else if (t === 'k') {
        bonus = state.fullmove < 15 ? (white && (c === 6 || c === 2) && r === 7 ? 30 : (!white && (c === 6 || c === 2) && r === 0 ? 30 : 0))
          : Math.round((7 - centerDist) * 4);
      }
      score += (white ? 1 : -1) * (val + bonus);
    }
    return score;
  }

  function sideScore(state, side) {
    var e = evaluate(state);
    return side === 'w' ? e : -e;
  }

  function orderMoves(moves) {
    return moves.slice().sort(function (a, b) {
      var sa = (a.captured ? PIECE_VALUES[a.captured.toLowerCase()] * 10 - PIECE_VALUES[a.piece.toLowerCase()] : 0) + (a.promotion ? 800 : 0);
      var sb = (b.captured ? PIECE_VALUES[b.captured.toLowerCase()] * 10 - PIECE_VALUES[b.piece.toLowerCase()] : 0) + (b.promotion ? 800 : 0);
      return sb - sa;
    });
  }

  function minimax(state, depth, alpha, beta, side) {
    var moves = generateLegalMoves(state);
    if (!moves.length) {
      if (inCheck(state, side === 'w')) return -99000 - depth;
      return 0;
    }
    if (depth <= 0) return sideScore(state, side);
    var ordered = orderMoves(moves);
    var best = -Infinity;
    for (var i = 0; i < ordered.length; i += 1) {
      var next = makeMove(state, ordered[i]);
      var score = -minimax(next, depth - 1, -beta, -alpha, side === 'w' ? 'b' : 'w');
      if (score > best) best = score;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }
    return best;
  }

  function chooseBotMove(state, level) {
    var moves = generateLegalMoves(state);
    if (!moves.length) return null;
    var depth = level === 'easy' ? 1 : level === 'hard' ? 3 : 2;
    if (level === 'easy' && Math.random() < 0.35) return moves[Math.floor(Math.random() * moves.length)];
    var ordered = orderMoves(moves);
    var side = state.turn;
    var bestScore = -Infinity;
    var best = [];
    for (var i = 0; i < ordered.length; i += 1) {
      var next = makeMove(state, ordered[i]);
      var score = -minimax(next, depth - 1, -Infinity, Infinity, side === 'w' ? 'b' : 'w');
      if (score > bestScore + 12) { bestScore = score; best = [ordered[i]]; }
      else if (Math.abs(score - bestScore) <= 12) { best.push(ordered[i]); if (score > bestScore + 12) bestScore = score; }
    }
    return best[Math.floor(Math.random() * best.length)] || ordered[0];
  }

  global.KulebakaChess = {
    START_FEN: START_FEN,
    parseFEN: parseFEN,
    toFEN: toFEN,
    initialState: initialState,
    squareName: squareName,
    squareIndex: squareIndex,
    generateLegalMoves: generateLegalMoves,
    makeMove: makeMove,
    inCheck: inCheck,
    gameStatus: gameStatus,
    toSAN: toSAN,
    evaluate: evaluate,
    chooseBotMove: chooseBotMove,
  };
})(typeof window !== 'undefined' ? window : globalThis);
