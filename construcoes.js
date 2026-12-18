/* Reino do Respeito: construções douradas e personagens do Reino.
   Cada fase vencida ergue uma construção nova no distrito (ilha). Tudo é desenhado aqui em SVG.
   Para trocar por arte do Google Flow: salve a imagem como assets/img/construcoes/NNN.webp (NNN = número da fase com 3 dígitos,
   ex.: 001.webp) e liste o número em assets/img/construcoes/lista.js. A imagem do Flow passa a valer no lugar do desenho. */
(function (root) {
  const OUT = '#6b3e0c';
  const mix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)); const A = h(a), B = h(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
  const P = (d, f, sw) => `<path d="${d}" fill="${f}" stroke="${OUT}" stroke-width="${sw || 2.6}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const R = (x, y, w, h, f, rx, sw) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx == null ? 2 : rx}" fill="${f}" stroke="${OUT}" stroke-width="${sw || 2.6}" stroke-linejoin="round"/>`;
  const C = (x, y, r, f, sw) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${OUT}" stroke-width="${sw || 2.6}"/>`;
  const E = (x, y, rx, ry, f, sw) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${OUT}" stroke-width="${sw || 2.6}"/>`;
  const GOLD = 'url(#au)', WALL = 'url(#pa)', ACC = 'url(#ac)';
  const estrela = (x, y, s) => `<path d="M${x} ${y - s} L${x + s * .3} ${y - s * .3} L${x + s} ${y} L${x + s * .3} ${y + s * .3} L${x} ${y + s} L${x - s * .3} ${y + s * .3} L${x - s} ${y} L${x - s * .3} ${y - s * .3} Z" fill="#fffbd0" stroke="#d99000" stroke-width="1.2"/>`;
  const sombraLado = (x, y, w, h) => `<rect x="${x + w * .74}" y="${y}" width="${w * .26}" height="${h}" fill="#5a3a10" opacity=".13"/>`;
  const corpo = (x, y, w, h, rx) => R(x, y, w, h, WALL, rx) + sombraLado(x + 1.3, y + 1.3, w - 2.6, h - 2.6);
  const tijolos = (x, y, w, h) => { let s = ''; for (let yy = y + 9; yy < y + h - 3; yy += 9) s += `<line x1="${x + 2}" y1="${yy}" x2="${x + w - 2}" y2="${yy}" stroke="#a8782a" stroke-width=".9" opacity=".5"/>`; return s; };
  const janela = (x, y, w, h) => R(x, y, w, h, '#7fd0ff', w / 2.2) + `<line x1="${x + w / 2}" y1="${y + 1}" x2="${x + w / 2}" y2="${y + h - 1}" stroke="${OUT}" stroke-width="1.6"/><line x1="${x + 1}" y1="${y + h / 2}" x2="${x + w - 1}" y2="${y + h / 2}" stroke="${OUT}" stroke-width="1.6"/><path d="M${x + 2} ${y + 3} L${x + w / 2 - 1} ${y + 3}" stroke="#fff" stroke-width="1.6" opacity=".85"/>`;
  const porta = (cx, y, w, h) => P(`M${cx - w / 2} ${y + h} V${y + w / 2} A${w / 2} ${w / 2} 0 0 1 ${cx + w / 2} ${y + w / 2} V${y + h} Z`, ACC) + `<circle cx="${cx + w / 4}" cy="${y + h * .62}" r="1.7" fill="#ffd23f" stroke="${OUT}" stroke-width=".8"/>`;
  const bandeira = (x, y) => `<line x1="${x}" y1="${y}" x2="${x}" y2="${y - 18}" stroke="${OUT}" stroke-width="2.4"/>` + P(`M${x} ${y - 18} L${x + 15} ${y - 13} L${x} ${y - 8} Z`, ACC, 2) + C(x, y - 19, 2.4, GOLD, 1.6);
  const cone = (x0, x1, yb, yt) => { const cx = (x0 + x1) / 2; return P(`M${x0} ${yb} L${cx} ${yt} L${x1} ${yb} Z`, GOLD) + `<path d="M${cx - 1} ${yt + 5} L${x0 + 9} ${yb - 3}" stroke="#fffbd0" stroke-width="2.4" opacity=".7" stroke-linecap="round"/>`; };
  const zinco = (x, y, w) => `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2" fill="${GOLD}" stroke="${OUT}" stroke-width="2"/>`;

  const ARQ = {
    casa: () => P('M26 118 V66 H94 V118 Z', WALL) + sombraLado(27, 67, 66, 51) + P('M18 70 L60 28 L102 70 Z', GOLD, 3) + '<path d="M58 36 L28 66" stroke="#fffbd0" stroke-width="3" opacity=".65" stroke-linecap="round"/>' + R(76, 36, 9, 20, WALL, 1) + R(74, 33, 13, 5, GOLD, 1.5) + janela(33, 78, 17, 19) + janela(70, 78, 17, 19) + porta(60, 92, 17, 26) + estrela(60, 46, 6),
    torre: () => R(40, 50, 40, 68, WALL, 3) + sombraLado(41.3, 51.3, 37.4, 65.4) + tijolos(40, 50, 40, 68) + cone(33, 87, 56, 8) + janela(52, 64, 16, 20) + porta(60, 96, 18, 22) + bandeira(60, 9) + R(37, 52, 46, 6, GOLD, 2),
    torreSino: () => corpo(36, 52, 48, 66, 2) + P('M30 54 L60 12 L90 54 Z', GOLD, 3) + R(44, 58, 32, 30, '#5a3a18', 14) + P('M50 84 Q50 68 60 66 Q70 68 70 84 Z', GOLD, 2.2) + C(60, 86, 3, '#fff1a0', 1.4) + porta(60, 96, 16, 22) + estrela(60, 24, 5) + `<line x1="60" y1="12" x2="60" y2="4" stroke="${OUT}" stroke-width="2.4"/>` + C(60, 3, 2.6, GOLD, 1.6),
    cupula: () => corpo(14, 76, 92, 42, 2) + [24, 42, 60, 78, 96].map(x => R(x - 3, 78, 7, 38, '#fff8e6', 1.5)).join('') + R(12, 72, 96, 7, GOLD, 2) + P('M32 72 A28 28 0 0 1 88 72 Z', GOLD, 3) + '<path d="M40 64 A22 22 0 0 1 56 48" fill="none" stroke="#fffbd0" stroke-width="3" opacity=".7" stroke-linecap="round"/>' + R(57, 34, 6, 10, GOLD, 1.5) + estrela(60, 28, 6) + porta(60, 90, 20, 28),
    fonte: () => E(60, 110, 44, 11, '#e9d3a2') + E(60, 106, 36, 8, '#7fd0ff') + E(60, 104, 30, 5, '#bfeaff', 1.4) + R(54, 62, 12, 42, WALL, 3) + E(60, 74, 24, 7, '#e9d3a2') + E(60, 72, 19, 4.5, '#7fd0ff', 1.4) + R(56, 44, 8, 22, WALL, 2) + E(60, 46, 12, 4, '#e9d3a2') + `<path d="M60 42 Q44 38 38 62 M60 42 Q76 38 82 62 M60 42 Q60 22 60 36" fill="none" stroke="#9fe2ff" stroke-width="3.2" stroke-linecap="round" opacity=".9"/>` + C(60, 36, 6, GOLD, 2) + estrela(60, 26, 5) + E(60, 112, 44, 10, 'none', 0),
    coreto: () => E(60, 112, 46, 9, '#e9d3a2') + R(18, 104, 84, 9, WALL, 3) + [28, 46, 74, 92].map(x => R(x - 3, 62, 7, 44, '#fff8e6', 2)).join('') + R(20, 56, 80, 8, GOLD, 2.5) + P('M20 56 Q22 34 60 16 Q98 34 100 56 Z', GOLD, 3) + '<path d="M32 50 Q36 36 54 26" fill="none" stroke="#fffbd0" stroke-width="3" opacity=".7" stroke-linecap="round"/>' + R(57, 8, 6, 12, GOLD, 1.5) + estrela(60, 6, 5) + R(46, 84, 28, 20, ACC, 4) + `<path d="M46 92 H74" stroke="#fff" stroke-width="1.6" opacity=".5"/>`,
    estatua: () => E(60, 114, 34, 7, '#e9d3a2') + corpo(38, 94, 44, 22, 2) + R(30, 108, 60, 9, '#e9d3a2', 2) + R(44, 78, 32, 18, WALL, 2) + P('M60 78 C60 78 38 66 38 48 C38 36 52 34 60 44 C68 34 82 36 82 48 C82 66 60 78 60 78 Z', GOLD, 3) + '<path d="M44 46 C44 42 48 40 52 42" fill="none" stroke="#fffbd0" stroke-width="3" stroke-linecap="round" opacity=".8"/>' + estrela(60, 22, 7) + estrela(88, 36, 4) + estrela(32, 34, 3.4),
    biblioteca: () => corpo(10, 66, 100, 52, 2) + R(6, 62, 108, 7, GOLD, 2.5) + P('M22 62 L60 30 L98 62 Z', GOLD, 3) + C(60, 50, 7, '#fff8e6', 2) + '<path d="M56 50 H64 M60 46 V54" stroke="#6b3e0c" stroke-width="1.8"/>' + [30, 48, 72, 90].map(x => R(x - 3, 72, 6, 46, '#fff8e6', 1.5)).join('') + porta(60, 90, 22, 28) + janela(14, 80, 11, 16) + janela(95, 80, 11, 16) + estrela(60, 22, 5),
    castelo: () => corpo(40, 52, 40, 66, 2) + [40, 49, 58, 67, 74].map(x => R(x, 44, 7, 10, WALL, 1)).join('') + R(14, 64, 24, 54, WALL, 3) + R(82, 64, 24, 54, WALL, 3) + cone(10, 42, 68, 36) + cone(78, 110, 68, 36) + R(50, 30, 20, 26, WALL, 3) + cone(46, 74, 34, 4) + bandeira(60, 6) + porta(60, 86, 24, 32) + janela(21, 76, 10, 14) + janela(89, 76, 10, 14) + janela(55, 40, 10, 12) + estrela(60, 74, 4),
    moinho: () => P('M40 118 L46 54 H74 L80 118 Z', WALL) + sombraLado(44, 56, 32, 60) + P('M42 56 A18 14 0 0 1 78 56 Z', GOLD, 3) + porta(60, 94, 16, 24) + janela(53, 66, 14, 16) + `<g transform="translate(60 48)">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a + 18})"><rect x="-2" y="-40" width="4" height="40" fill="#8a5a22" stroke="${OUT}" stroke-width="1.6"/><rect x="2" y="-40" width="13" height="22" rx="1.5" fill="#fff3d6" stroke="${OUT}" stroke-width="2"/><path d="M2 -29 H15 M8 -40 V-18" stroke="#c9a15a" stroke-width="1"/></g>`).join('')}</g>` + C(60, 48, 5, GOLD, 2.2),
    farol: () => P('M44 118 L50 38 H70 L76 118 Z', '#fff8e6') + P('M47 100 L48.5 84 H71.5 L73 100 Z', ACC, 1.8) + P('M49.5 66 L51 52 H69 L70.5 66 Z', ACC, 1.8) + R(42, 112, 36, 6, '#e9d3a2', 2) + R(44, 30, 32, 9, GOLD, 2.4) + R(49, 14, 22, 18, '#fff1a0', 4) + '<path d="M52 18 V30 M60 16 V30 M68 18 V30" stroke="#d99000" stroke-width="1.6"/>' + cone(46, 74, 16, 0) + '<path d="M72 22 L112 10 M72 26 L114 28 M48 22 L8 10 M48 26 L6 28" stroke="#fff1a0" stroke-width="3" opacity=".6" stroke-linecap="round"/>' + porta(60, 98, 12, 20),
    arco: () => R(14, 52, 26, 66, WALL, 3) + R(80, 52, 26, 66, WALL, 3) + tijolos(14, 52, 26, 66) + tijolos(80, 52, 26, 66) + P('M18 118 V84 A42 42 0 0 1 102 84 V118 H82 V84 A22 22 0 0 0 38 84 V118 Z', 'none', 0) + P('M14 56 A46 46 0 0 1 106 56 L88 60 A28 28 0 0 0 32 60 Z', GOLD, 3) + R(52, 12, 16, 16, GOLD, 3) + estrela(60, 20, 6) + R(36, 76, 48, 42, 'url(#ca)', 18, 2) + bandeira(26, 52) + bandeira(94, 52),
    relogio: () => P('M42 118 L45 44 H75 L78 118 Z', WALL) + sombraLado(44, 46, 30, 70) + C(60, 66, 14, '#fff8e6', 3) + `<path d="M60 66 V57 M60 66 L67 70" stroke="${OUT}" stroke-width="2.4" stroke-linecap="round"/>` + [0, 90, 180, 270].map(a => `<circle cx="${60 + Math.sin(a * Math.PI / 180) * 10.5}" cy="${66 - Math.cos(a * Math.PI / 180) * 10.5}" r="1.2" fill="${OUT}"/>`).join('') + R(38, 44, 44, 7, GOLD, 2.4) + cone(36, 84, 44, 8) + porta(60, 98, 14, 20) + R(38, 112, 44, 6, '#e9d3a2', 2) + estrela(60, 4, 4),
    mural: () => R(8, 100, 104, 18, '#e9d3a2', 3) + corpo(12, 50, 96, 54, 4) + R(18, 56, 84, 42, 'url(#cm)', 3, 2.2) + P('M24 94 A20 20 0 0 1 64 94', 'none', 0) + ['#ff5a5a', '#ffb02e', '#ffe14a', '#4cd16a', '#3aa0ff'].map((c, i) => `<path d="M${26 + i * 3} 94 A${22 - i * 3} ${22 - i * 3} 0 0 1 ${70 - i * 3 + 0} 94" fill="none" stroke="${c}" stroke-width="3"/>`).join('') + P('M82 72 C82 72 70 66 70 59 C70 54 77 53 82 58 C87 53 94 54 94 59 C94 66 82 72 82 72 Z', '#ff4f7a', 1.8) + R(8, 44, 104, 8, GOLD, 2.6) + estrela(60, 38, 7),
    arena: () => P('M8 118 V82 Q8 62 28 60 H92 Q112 62 112 82 V118 Z', WALL) + sombraLado(12, 64, 96, 52) + [24, 42, 60, 78, 96].map(x => P(`M${x - 6} 118 V96 A6 6 0 0 1 ${x + 6} 96 V118 Z`, '#5a3a18', 1.8)).join('') + R(6, 56, 108, 8, GOLD, 2.6) + E(60, 54, 44, 9, '#5cc85a') + E(60, 54, 24, 4.5, 'none', 1.4) + '<line x1="60" y1="46" x2="60" y2="62" stroke="#fff" stroke-width="1.4" opacity=".8"/>' + bandeira(16, 56) + bandeira(104, 56) + estrela(60, 30, 7),
    jardim: () => E(60, 108, 52, 12, '#7ed957') + E(60, 106, 46, 9, '#5cc85a', 1.8) + [[24, 104, '#ff6f91'], [38, 112, '#ffd23f'], [84, 106, '#ff9a3f'], [96, 112, '#c07bff'], [70, 114, '#ff6f91'], [50, 116, '#fff']].map(([x, y, c]) => C(x, y, 4.2, c, 1.6) + C(x, y, 1.4, '#ffd23f', .6)).join('') + R(30, 52, 6, 56, GOLD, 2) + R(84, 52, 6, 56, GOLD, 2) + P('M30 56 A30 30 0 0 1 90 56', 'none', 0) + `<path d="M33 58 A27 27 0 0 1 87 58" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/><path d="M33 58 A27 27 0 0 1 87 58" fill="none" stroke="url(#au)" stroke-width="4.5" stroke-linecap="round"/>` + [[36, 66], [44, 44], [60, 34], [76, 44], [84, 66], [34, 90], [86, 90]].map(([x, y], i) => C(x, y, 5, ['#ff5a7a', '#ffd23f', '#ff9a3f'][i % 3], 1.6)).join('') + estrela(60, 24, 6),
    coracao: () => E(60, 112, 40, 8, '#e9d3a2') + E(60, 106, 32, 7, WALL) + R(48, 88, 24, 18, WALL, 3) + P('M60 92 C60 92 26 74 26 46 C26 28 48 24 60 40 C72 24 94 28 94 46 C94 74 60 92 60 92 Z', GOLD, 3.4) + '<path d="M34 46 C34 38 40 34 48 36" fill="none" stroke="#fffbd0" stroke-width="4" stroke-linecap="round" opacity=".85"/>' + estrela(98, 26, 5) + estrela(22, 30, 4) + estrela(60, 12, 5),
    teatro: () => corpo(12, 70, 96, 48, 2) + P('M6 72 Q60 28 114 72 Z', GOLD, 3) + R(30, 76, 60, 42, '#5a1f2a', 3) + P('M30 76 Q44 100 36 118 H30 Z', ACC, 2) + P('M90 76 Q76 100 84 118 H90 Z', ACC, 2) + '<path d="M30 80 H90" stroke="#ffd23f" stroke-width="3"/>' + C(60, 54, 8, '#fff8e6', 2) + `<path d="M56 52 q4 5 8 0 M56 49 h.1 M64 49 h.1" stroke="${OUT}" stroke-width="1.8" fill="none" stroke-linecap="round"/>` + estrela(60, 26, 5)
  };
  /* grupos: no começo da ilha, prédios grandes; depois, os pequenos */
  const GRANDES = ['biblioteca', 'cupula', 'arena', 'torreSino', 'teatro', 'relogio', 'moinho', 'farol'];
  const PEQUENOS = ['fonte', 'coreto', 'estatua', 'arco', 'mural', 'jardim', 'coracao', 'casa', 'torre'];
  const NOMES = { biblioteca: 'Biblioteca', cupula: 'Salão', arena: 'Arena', torreSino: 'Torre do Sino', teatro: 'Teatro', relogio: 'Torre do Relógio', moinho: 'Moinho', farol: 'Farol', fonte: 'Fonte', coreto: 'Coreto', estatua: 'Estátua', arco: 'Portal', mural: 'Mural', jardim: 'Jardim', coracao: 'Monumento', casa: 'Casa', torre: 'Torre', castelo: 'Castelo' };
  const ESC = { castelo: 1.2, biblioteca: 1.02, cupula: .98, arena: 1.0, teatro: .95, mural: .95, farol: .9, relogio: .85, torre: .8, torreSino: .86, estatua: .78, fonte: .85, coreto: .9, coracao: .85, jardim: .95, arco: .95, moinho: .95, casa: .9 };
  const PAREDES = [['#fff7e0', '#f1d796'], ['#ffeadf', '#f0b99c'], ['#eaf7ff', '#a9d4ee'], ['#f3ffe9', '#bfe5a2'], ['#fbefff', '#dcb6f0'], ['#fff1c8', '#f0c76a']];
  const ACENTOS = [['#ff6b5a', '#c4271b'], ['#4aa3ff', '#1c5fc0'], ['#46cf7e', '#1b8a4b'], ['#b57cff', '#6b2fc2'], ['#ffa14a', '#d4600a'], ['#35d0c8', '#14877f']];
  /* virtudes de cada distrito (artigo, nome): servem para batizar as construções */
  const VIRTUDES = [
    [['do', 'Respeito'], ['da', 'Amizade'], ['da', 'Empatia']], [['da', 'Diferença'], ['do', 'Acolhimento'], ['da', 'Cultura']], [['do', 'Jogo Limpo'], ['da', 'Equipe'], ['da', 'Coragem']],
    [['da', 'Gentileza'], ['do', 'Perfil Seguro'], ['da', 'Ajuda']], [['da', 'Privacidade'], ['da', 'Senha Forte'], ['da', 'Verdade']], [['da', 'Escuta'], ['do', 'Cuidado'], ['da', 'Empatia']],
    [['da', 'Proteção'], ['da', 'Família'], ['do', 'Apoio']], [['da', 'Paz'], ['do', 'Diálogo'], ['da', 'União']]
  ].concat([
    [['da', 'Boa Vizinhança'], ['do', 'Bom Dia'], ['da', 'Gentileza']], [['da', 'Mensagem Gentil'], ['do', 'Diálogo'], ['da', 'Paciência']], [['da', 'Escuta'], ['do', 'Silêncio Atento'], ['da', 'Atenção']],
    [['da', 'Coragem'], ['da', 'Denúncia'], ['do', 'Pedido de Ajuda']], [['da', 'Autoestima'], ['do', 'Espelho Gentil'], ['da', 'Aceitação']], [['da', 'Diversidade'], ['das', 'Cores'], ['da', 'Cultura']],
    [['da', 'Inclusão'], ['da', 'Acessibilidade'], ['do', 'Direito de Todos']], [['da', 'Igualdade'], ['da', 'Justiça'], ['da', 'Cooperação']], [['da', 'Verdade'], ['da', 'Checagem'], ['da', 'Honestidade']],
    [['da', 'Privacidade'], ['do', 'Consentimento'], ['da', 'Confiança']], [['da', 'Reparação'], ['do', 'Perdão'], ['da', 'Responsabilidade']], [['das', 'Emoções'], ['do', 'Abraço'], ['da', 'Calma']],
    [['do', 'Jogo Limpo'], ['da', 'Torcida Amiga'], ['da', 'Vitória Justa']], [['da', 'Mediação'], ['do', 'Acordo'], ['da', 'Conversa']], [['da', 'Paz'], ['do', 'Reino Unido'], ['da', 'Esperança']]
  ]);

  function svg(arq, pi, ai) {
    const p = PAREDES[pi % PAREDES.length], a = ACENTOS[ai % ACENTOS.length], f = ARQ[arq] || ARQ.casa;
    const defs = `<linearGradient id="au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".42" stop-color="#ffd23f"/><stop offset="1" stop-color="#e48f00"/></linearGradient>
      <linearGradient id="pa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset="1" stop-color="${p[1]}"/></linearGradient>
      <linearGradient id="ac" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a[0]}"/><stop offset="1" stop-color="${a[1]}"/></linearGradient>
      <linearGradient id="ca" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfeaff"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient>
      <linearGradient id="cm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fdcff"/><stop offset="1" stop-color="#d8f5ff"/></linearGradient>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 130"><defs>${defs}</defs><ellipse cx="60" cy="119" rx="${arq === 'arena' || arq === 'biblioteca' ? 54 : 44}" ry="7" fill="#2b1a00" opacity=".25"/>${f()}</svg>`;
  }
  const cache = {};
  const uri = (arq, pi, ai) => { const k = arq + pi + ai; return cache[k] || (cache[k] = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg(arq, pi, ai))); };

  /* Gera as construções do reino: uma por fase de cada distrito; a última fase do distrito ergue a ponte para o próximo. */
  function aplicar(ILHAS, QTD, INICIO) {
    let g = 0;
    ILHAS.forEach((I, i) => {
      const n = QTD[i], ult = i === ILHAS.length - 1, vs = VIRTUDES[i] || VIRTUDES[VIRTUDES.length - 1];
      I.cons = [];
      for (let k = 0; k < n; k++, g++) {
        const fim = k === n - 1;
        if (fim && !ult) { I.cons.push(['Ponte Dourada para ' + (ILHAS[i + 1] ? ILHAS[i + 1].nome : 'o Reino'), 'ponte', 0, 'ponte', g]); continue; }
        const arq = fim ? 'castelo' : k < 3 ? GRANDES[(i * 3 + k) % GRANDES.length] : PEQUENOS[(i + k) % PEQUENOS.length];
        const v = vs[k % vs.length], fx = root.RRFases && root.RRFases.FASES[g], nome = fim ? 'Cidadela da Paz' : (fx && (fx.extra || fx.nova)) ? fx.nome : `${NOMES[arq]} ${v[0]} ${v[1]}`;
        I.cons.push([nome, `ark:${arq}:${(i + k * 2) % 6}:${(i * 2 + k) % 6}`, 0, 'predio', g]);
      }
    });
  }
  /* qual imagem 3D da pasta construcoes/ vale para a fase g (0 = fase 1). As 36 fases originais usam NNN.webp pela ordem original;
     as fases extras usam eNNN.webp (lista em RR_CONSTRUCOES_E) e, enquanto não houver, repetem uma construção 3D da mesma ilha. */
  let _m = null;
  function mapa() {
    if (_m) return _m; _m = {};
    const F = root.RRFases; if (!F) return _m;
    const orig = [], ex = [];
    F.FASES.forEach((f, i) => { if (f.extra) ex.push(i); else if (!f.cons20) orig.push(i); });
    orig.forEach((g, n) => { const k = F.FASES[g].imgO || (n + 1); _m[g] = (root.RR_CONSTRUCOES || []).includes(k) ? String(k).padStart(3, '0') : null; });
    ex.forEach((g, n) => {
      const k = F.FASES[g].imgE || (n + 1);
      if ((root.RR_CONSTRUCOES_E || []).includes(k)) { _m[g] = 'e' + String(k).padStart(3, '0'); return; }
      const ilha = F.ilhaDe(g), base = orig.filter(o => F.ilhaDe(o) === ilha && _m[o]);
      _m[g] = base.length ? _m[base[n % base.length]] : null;
    });
    F.FASES.forEach((f, i) => { if (f.cons20) _m[i] = '../construcoes20/' + f.cons20; });
    return _m;
  }
  const arte3d = g => mapa()[g] || null;
  /* endereço da imagem de uma construção: arte do Flow se estiver listada, senão o desenho dourado */
  function url(c, IMG) {
    if (!c) return '';
    if (c[3] === 'ponte') return IMG('decor/ponte');
    const arq3d = arte3d(c[4]);
    if (arq3d) return IMG('construcoes/' + arq3d);
    const [, arq, pi, ai] = c[1].split(':'); return uri(arq, +pi, +ai);
  }
  const escala = c => c && c[3] === 'predio' ? (ESC[(c[1].split(':')[1])] || 1) : 1;
  const razao = 130 / 120;

  /* ===== personagens do Reino (busto em SVG) ===== */
  const olho = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.25}" fill="#fff" stroke="${OUT}" stroke-width="1.6"/><circle cx="${x + .6}" cy="${y + .5}" r="${r * .62}" fill="#3b2410"/><circle cx="${x + 1.6}" cy="${y - 1}" r="${r * .22}" fill="#fff"/>`;
  const rosto = (cx, cy, r, pele) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 1.06}" fill="${pele}" stroke="${OUT}" stroke-width="2.4"/><ellipse cx="${cx - r * .55}" cy="${cy + r * .32}" rx="${r * .16}" ry="${r * .1}" fill="#ff8f8f" opacity=".55"/><ellipse cx="${cx + r * .55}" cy="${cy + r * .32}" rx="${r * .16}" ry="${r * .1}" fill="#ff8f8f" opacity=".55"/>`;
  const sorriso = (cx, y, w) => `<path d="M${cx - w} ${y} Q${cx} ${y + w * .9} ${cx + w} ${y}" fill="none" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/>`;
  const coroa = (cx, y, w) => P(`M${cx - w} ${y} L${cx - w} ${y - 14} L${cx - w * .5} ${y - 7} L${cx} ${y - 17} L${cx + w * .5} ${y - 7} L${cx + w} ${y - 14} L${cx + w} ${y} Z`, GOLD, 2.2) + C(cx, y - 11, 2.4, '#ff4f6e', 1) + C(cx - w * .6, y - 5, 1.7, '#3aa0ff', .8) + C(cx + w * .6, y - 5, 1.7, '#3aa0ff', .8);
  const RET = {
    rei: () => P('M8 140 Q10 98 50 94 Q90 98 92 140 Z', '#c8372d', 2.6) + P('M24 100 Q50 116 76 100 L82 116 Q50 132 18 116 Z', '#fff', 2.2) + rosto(50, 58, 24, '#f6c9a2') + P('M26 62 Q26 96 50 100 Q74 96 74 62 Q66 82 50 82 Q34 82 26 62 Z', '#f4f1ea', 2.2) + P('M38 70 Q50 64 62 70 Q50 76 38 70 Z', '#f4f1ea', 1.8) + olho(41, 54, 3.6) + olho(59, 54, 3.6) + `<path d="M34 46 Q41 42 47 46 M53 46 Q59 42 66 46" fill="none" stroke="#e8e4da" stroke-width="3.4" stroke-linecap="round"/>` + sorriso(50, 76, 6) + coroa(50, 36, 17),
    rainha: () => P('M8 140 Q10 98 50 94 Q90 98 92 140 Z', '#8a46d4', 2.6) + P('M36 98 Q50 108 64 98' , 'none', 0) + `<path d="M34 100 Q50 114 66 100" fill="none" stroke="#ffd23f" stroke-width="4"/>` + C(50, 112, 4.5, '#ff4f6e', 1.4) + P('M22 56 Q18 20 50 20 Q82 20 78 56 Q74 38 50 38 Q26 38 22 56 Z', '#7a4320', 2.4) + C(50, 15, 9, '#7a4320', 2.4) + rosto(50, 58, 22, '#f2bf96') + P('M28 56 Q36 36 50 38 Q64 36 72 56 Q60 46 50 46 Q40 46 28 56 Z', '#7a4320', 2) + olho(42, 58, 3.4) + olho(58, 58, 3.4) + `<path d="M36 51 Q42 48 47 51 M53 51 Q58 48 64 51" fill="none" stroke="#5a3010" stroke-width="2.2" stroke-linecap="round"/><path d="M44 72 Q50 77 56 72 Q50 74 44 72 Z" fill="#d6304f" stroke="${OUT}" stroke-width="1.4"/>` + P('M36 32 L40 20 L45 28 L50 16 L55 28 L60 20 L64 32 Z', GOLD, 2) + C(50, 24, 2.4, '#3aa0ff', 1),
    lia: () => P('M12 140 Q14 100 50 96 Q86 100 88 140 Z', '#2f86e0', 2.6) + P('M40 98 L50 114 L60 98 Z', '#fff', 2) + R(62, 108, 16, 10, '#ffd23f', 2, 1.8) + P('M20 52 Q16 14 50 14 Q84 14 80 52 Q76 34 50 34 Q24 34 20 52 Z', '#e0702a', 2.4) + C(14, 66, 9, '#e0702a', 2.2) + C(86, 66, 9, '#e0702a', 2.2) + rosto(50, 58, 22, '#f6c9a2') + P('M28 54 Q38 36 52 38 Q64 36 72 54 Q60 44 50 44 Q40 44 28 54 Z', '#e0702a', 2) + olho(42, 58, 3.6) + olho(58, 58, 3.6) + `<path d="M43 71 Q50 78 57 71" fill="none" stroke="${OUT}" stroke-width="2" stroke-linecap="round"/><g fill="#d28a5a"><circle cx="40" cy="66" r=".8"/><circle cx="44" cy="67" r=".8"/><circle cx="56" cy="67" r=".8"/><circle cx="60" cy="66" r=".8"/></g>` + P('M34 30 L38 20 L44 26 L50 16 L56 26 L62 20 L66 30 Z', GOLD, 2),
    ravi: () => P('M12 140 Q8 94 50 88 Q92 94 88 140 Z', '#6b4a2a', 2.6) + P('M28 140 Q28 108 50 104 Q72 108 72 140 Z', '#f3e0b8', 2) + [[40, 120], [50, 126], [60, 120], [45, 132], [55, 132]].map(([x, y]) => `<path d="M${x - 4} ${y} q4 4 8 0" fill="none" stroke="#c9a15a" stroke-width="1.6"/>`).join('') + E(50, 62, 30, 28, '#8a6035') + E(50, 66, 22, 20, '#f3e0b8', 2) + P('M22 38 L28 56 L40 44 Z', '#6b4a2a', 2) + P('M78 38 L72 56 L60 44 Z', '#6b4a2a', 2) + C(38, 58, 11, '#fff8e0', 2.4) + C(62, 58, 11, '#fff8e0', 2.4) + C(38, 58, 8, 'none', 0) + `<circle cx="38" cy="58" r="11" fill="none" stroke="#ffd23f" stroke-width="2.4"/><circle cx="62" cy="58" r="11" fill="none" stroke="#ffd23f" stroke-width="2.4"/><path d="M49 58 H51" stroke="#ffd23f" stroke-width="2.4"/>` + C(39, 59, 5.4, '#2a1a0a', 0) + C(61, 59, 5.4, '#2a1a0a', 0) + C(41, 57, 1.8, '#fff', 0) + C(63, 57, 1.8, '#fff', 0) + P('M45 70 L50 80 L55 70 Z', '#ff9a2f', 2) + P('M20 42 L50 -2 L80 42 Q50 34 20 42 Z', '#2f5fd0', 2.6) + R(16, 38, 68, 7, GOLD, 2) + estrela(50, 24, 5) + estrela(40, 34, 2.6),
    vizir: () => P('M8 140 Q12 100 50 96 Q88 100 92 140 Z', '#4b2a78', 2.6) + P('M24 100 L50 126 L76 100 L70 94 L50 108 L30 94 Z', '#2c1650', 2) + P('M40 98 L50 118 L60 98 Z', '#ffd23f', 1.8) + P('M30 50 Q28 88 50 98 Q72 88 70 50 Z', '#d9c7a0', 2.4) + P('M32 78 Q50 118 68 78 Q60 94 50 94 Q40 94 32 78 Z', '#2a1a1a', 2) + olho(42, 64, 3) + olho(58, 64, 3) + `<path d="M34 55 L47 61 M66 55 L53 61" stroke="#2a1a1a" stroke-width="3.2" stroke-linecap="round"/><path d="M40 78 Q50 75 60 78 Q50 83 40 78 Z" fill="#2a1a1a"/><path d="M44 84 Q50 88 57 83" fill="none" stroke="${OUT}" stroke-width="1.8" stroke-linecap="round"/>` + E(50, 26, 26, 20, '#7b3fc4') + P('M24 36 Q50 48 76 36 L74 47 Q50 58 26 47 Z', '#5a2aa0', 2.2) + C(50, 41, 5, '#ff3d6a', 1.8) + estrela(50, 41, 3.4) + P('M46 8 Q50 -8 58 0 Q52 4 52 12 Z', '#ffd23f', 2)
  };
  const NOMES_PERS = { rei: 'Rei Benício', rainha: 'Rainha Aurora', lia: 'Princesa Lia', ravi: 'Mestre Ravi', vizir: 'Vizir Cochicho' };
  const retrato = q => RET[q] ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -8 112 156">${RET[q]()}<defs><linearGradient id="au" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a8"/><stop offset=".42" stop-color="#ffd23f"/><stop offset="1" stop-color="#e48f00"/></linearGradient></defs></svg>` : '';
  const retratoUri = q => 'data:image/svg+xml;utf8,' + encodeURIComponent(retrato(q));

  root.RRConst = { aplicar, url, uri, svg, escala, razao, retrato, retratoUri, NOMES_PERS, ARQ: Object.keys(ARQ), PERSONAGENS: Object.keys(RET), VIRTUDES };
})(window);
