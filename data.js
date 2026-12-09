/* Dados e desenho das cenas */
const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ---------- Cena desenhada: céu, sol, colinas, árvore, túmulos ---------- */
const KEYS = [
  {top:'#7a2a2c',mid:'#d9662e',hor:'#ffc27a',sun:'#fff0c8',far:'#8a3a2a',hill:'#4a1e18',near:'#1c0f0d',cloud:'#f2a066'},
  {top:'#2a0d16',mid:'#8a2a1a',hor:'#e8742a',sun:'#ffb35e',far:'#5a1d1c',hill:'#2e1212',near:'#120a0a',cloud:'#b8482a'},
  {top:'#07060b',mid:'#140d18',hor:'#2e1420',sun:'#6a2a24',far:'#1c0f16',hill:'#120a10',near:'#070506',cloud:'#2a1620'}
];
const hx = h => [1,3,5].map(i => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, k) => '#' + hx(a).map((v, i) => Math.round(v + (hx(b)[i] - v) * k).toString(16).padStart(2, '0')).join('');
const pal = t => { const a = t < .5 ? KEYS[0] : KEYS[1], b = t < .5 ? KEYS[1] : KEYS[2], k = t < .5 ? t * 2 : (t - .5) * 2; const o = {}; for (const n in a) o[n] = mix(a[n], b[n], k); return o; };
const rng = seed => { let s = seed % 2147483647 || 7; return () => (s = s * 16807 % 2147483647) / 2147483647; };
let sceneN = 0;

function tree(x, y, len, col, seed, lean) {
  const r = rng(seed); let out = '', leaves = '';
  const br = (x1, y1, l, a, d) => {
    const x2 = x1 + Math.cos(a) * l, y2 = y1 - Math.sin(a) * l;
    out += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}Q${((x1 + x2) / 2 + (r() - .5) * l * .2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke-width="${(d * d * .32 + .6).toFixed(1)}"/>`;
    if (d <= 2) for (let i = 0; i < 3; i++) leaves += `<circle cx="${(x2 + (r() - .5) * l * 1.2).toFixed(1)}" cy="${(y2 + (r() - .5) * l * .8).toFixed(1)}" r="${(l * (.28 + r() * .3)).toFixed(1)}"/>`;
    if (d === 0) return;
    const n = d > 5 ? 2 : 2 + (r() > .6 ? 1 : 0);
    for (let i = 0; i < n; i++) br(x2, y2, l * (.68 + r() * .14), a + (i - (n - 1) / 2) * (.42 + r() * .3) + (r() - .5) * .25, d - 1);
  };
  br(x, y, len, Math.PI / 2 + lean, 7);
  return `<g stroke="${col}" fill="none" stroke-linecap="round">${out}</g><g fill="${col}">${leaves}</g>`;
}

function scene(o) {
  const w = o.w || 400, h = o.h || 400, t = Math.max(0, Math.min(1, o.t ?? .4)), p = pal(t), id = 'sc' + (++sceneN), r = rng(o.seed || 11);
  const hy = h * (o.hy || .66), sx = w * (o.sx ?? .62), sr = Math.min(w, h) * (o.sr || .075);
  const sy = hy - h * .2 + t * h * .3;
  const hill = x => hy + h * .07 + h * .05 * Math.sin(x / w * Math.PI * 1.25 + .5);
  let s = `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><defs>
  <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p.top}"/><stop offset=".55" stop-color="${p.mid}"/><stop offset="1" stop-color="${p.hor}"/></linearGradient>
  <radialGradient id="${id}g"><stop offset="0" stop-color="${p.sun}" stop-opacity=".85"/><stop offset=".35" stop-color="${p.hor}" stop-opacity=".45"/><stop offset="1" stop-color="${p.hor}" stop-opacity="0"/></radialGradient>
  </defs><rect width="${w}" height="${h}" fill="url(#${id}s)"/>`;
  if (t > .55) { const so = ((t - .55) * 2.2).toFixed(2); let st = ''; for (let i = 0; i < 40; i++) st += `<circle cx="${(r() * w).toFixed(0)}" cy="${(r() * hy * .7).toFixed(0)}" r="${(r() * 1.1 + .3).toFixed(1)}"/>`; s += `<g fill="#f3e7d3" opacity="${so}">${st}</g>`; }
  s += `<circle cx="${sx}" cy="${sy}" r="${sr * 6}" fill="url(#${id}g)"/><circle ${o.sink ? 'class="sunsink"' : ''} cx="${sx}" cy="${sy}" r="${sr}" fill="${p.sun}"/>`;
  for (let i = 0; i < 5; i++) { const cy = hy * (.35 + r() * .5), cw = w * (.25 + r() * .35); s += `<ellipse cx="${(r() * w).toFixed(0)}" cy="${cy.toFixed(0)}" rx="${(cw / 2).toFixed(0)}" ry="${(h * (.006 + r() * .01)).toFixed(1)}" fill="${p.cloud}" opacity="${(.35 + r() * .3).toFixed(2)}"/>`; }
  let far = `M0 ${h}L0 ${hy}`; for (let x = 0; x <= w; x += w / 12) far += `L${x.toFixed(0)} ${(hy - h * .02 - Math.abs(Math.sin(x * .021 + (o.seed || 1))) * h * .045).toFixed(0)}`; far += `L${w} ${h}Z`;
  s += `<path d="${far}" fill="${p.far}"/>`;
  let hp = `M0 ${h}`; for (let x = 0; x <= w; x += w / 40) hp += `L${x.toFixed(1)} ${hill(x).toFixed(1)}`; hp += `L${w} ${h}Z`;
  s += `<path d="${hp}" fill="${p.hill}"/>`;
  const g = o.graves || 0;
  for (let i = 0; i < g; i++) {
    const g0 = o.gmin || .05, x = w * (g0 + r() * (.95 - g0)), y = hill(x) + 2, k = (.6 + r() * .6) * h / 400;
    s += r() > .45 ? `<path fill="${p.near}" d="M${x - 1.6 * k} ${y}V${y - 26 * k}H${x - 7 * k}V${y - 30 * k}H${x - 1.6 * k}V${y - 37 * k}H${x + 1.6 * k}V${y - 30 * k}H${x + 7 * k}V${y - 26 * k}H${x + 1.6 * k}V${y}Z"/>`
      : `<path fill="${p.near}" d="M${x - 8 * k} ${y}V${y - 16 * k}A${8 * k} ${8 * k} 0 0 1 ${x + 8 * k} ${y - 16 * k}V${y}Z"/>`;
  }
  if (o.chapel) {
    const cx = w * (o.cx || .3), cy = hill(cx) + 4, k = h / 400 * (o.ck || 1);
    let v = ''; for (let i = 0; i < 16; i++) { const side = r() > .5 ? 1 : -1; v += `<circle cx="${(cx + side * (18 + r() * 12) * k).toFixed(1)}" cy="${(cy - r() * 56 * k).toFixed(1)}" r="${((1.6 + r() * 2.6) * k).toFixed(1)}"/>`; }
    s += `<g fill="${p.near}"><rect x="${cx - 26 * k}" y="${cy - 52 * k}" width="${52 * k}" height="${52 * k}"/><path d="M${cx - 32 * k} ${cy - 50 * k}L${cx} ${cy - 80 * k}L${cx + 32 * k} ${cy - 50 * k}Z"/><rect x="${cx - 1.6 * k}" y="${cy - 100 * k}" width="${3.2 * k}" height="${22 * k}"/><rect x="${cx - 8 * k}" y="${cy - 94 * k}" width="${16 * k}" height="${3.2 * k}"/></g><g fill="${mix(p.near, p.hill, .5)}">${v}</g><path d="M${cx - 9 * k} ${cy}V${cy - 22 * k}A${9 * k} ${9 * k} 0 0 1 ${cx + 9 * k} ${cy - 22 * k}V${cy}Z" fill="${mix(p.hor, '#000000', .45)}" opacity=".85"/>`;
  }
  if (o.figures) {
    const fy = hill(w * .55) + 6, k = h / 400 * 1.1, a = w * .5, b = w * .6;
    s += `<g fill="${p.near}"><circle cx="${a}" cy="${fy - 52 * k}" r="${5.5 * k}"/><path d="M${a - 9 * k} ${fy - 45 * k}h${18 * k}l${2 * k} ${26 * k}h-${5 * k}l-${1 * k} ${19 * k}h-${3 * k}l-${1 * k}-${18 * k}-${1 * k} ${18 * k}h-${3 * k}l-${1 * k}-${19 * k}h-${5 * k}z"/><circle cx="${b}" cy="${fy - 47 * k}" r="${5 * k}"/><path d="M${b - 5 * k} ${fy - 41 * k}h${10 * k}l${8 * k} ${30 * k}h-${26 * k}z"/><rect x="${b - 4 * k}" y="${fy - 11 * k}" width="${2.2 * k}" height="${11 * k}"/><rect x="${b + 2 * k}" y="${fy - 11 * k}" width="${2.2 * k}" height="${11 * k}"/></g>`;
  }
  if (o.tree) { const tx = w * (o.tx ?? (o.tree === 'l' ? .14 : .84)); s += tree(tx, hill(tx) + 4, h * (o.tl || .12), p.near, o.seed || 5, o.tree === 'l' ? -.08 : .08); }
  if (o.gate) {
    const gx = w * (o.gx || .08), gw = w * .34, gy = h, top = h * .52; let bars = '';
    for (let i = 1; i < 12; i++) { const x = gx + gw * i / 12; bars += `<rect x="${x - 1.4}" y="${top + Math.sin(i / 12 * Math.PI) * -h * .05}" width="2.8" height="${gy - top}"/>`; }
    s += `<g fill="${p.near}"><rect x="${gx - 12}" y="${top - 30}" width="20" height="${gy - top + 30}"/><rect x="${gx + gw - 8}" y="${top - 30}" width="20" height="${gy - top + 30}"/>${bars}<path d="M${gx} ${top + 4}Q${gx + gw / 2} ${top - h * .1} ${gx + gw} ${top + 4}" stroke="${p.near}" stroke-width="5" fill="none"/></g>`;
  }
  s += `<path d="M0 ${h}L0 ${h * .94}Q${w * .3} ${h * .9} ${w * .6} ${h * .95}T${w} ${h * .93}V${h}Z" fill="${p.near}"/></svg>`;
  return s;
}


const ICONS = {
  vida:'<path d="M12 3v18M5 9c3 0 7-2 7-6M19 9c-3 0-7-2-7-6M6 21h12"/><circle cx="12" cy="13" r="3"/>',
  obras:'<path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/>',
  conto:'<path d="M3 17h18M6 17a6 6 0 0 1 12 0"/><path d="M12 7V4M5.6 9.6 3.5 7.5M18.4 9.6l2.1-2.1"/>',
  pers:'<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.6"/><path d="M3 20c0-3.5 2.2-6 5-6s5 2.5 5 6M13 20l1.5-7h4L21 20"/>',
  anal:'<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5M8 10.5h5"/>',
  cur:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>'
};
const HL = [
  {k:'vida', n:'Vida', s:[
    {h:'São Paulo, 1918', b:`<p>Lygia de Azevedo Fagundes nasceu em São Paulo em <b>19 de abril de 1918</b>. Durante décadas a data divulgada foi 1923; em 2022, a certidão de casamento revelou o ano verdadeiro.</p><p>O pai era advogado e promotor público, e a família mudou-se por cidades do interior paulista conforme as nomeações dele. A mãe, Zazita, era pianista. As memórias da infância viraram matéria de ficção.</p><img src="img/lygia.jpg" alt="Lygia Fagundes Telles sentada numa cadeira de palhinha, diante de painéis de madeira" style="max-height:220px;object-fit:cover;width:100%">`},
    {h:'Direito e primeiras páginas', b:`<p>Formou-se em Educação Física e depois em <b>Direito, na Faculdade do Largo São Francisco (USP)</b>, numa turma com pouquíssimas mulheres.</p><p>Estreou em livro em 1938, com contos. Trabalhou como procuradora no Instituto de Previdência do Estado de São Paulo de 1961 a 1991, sem nunca parar de escrever.</p>`},
    {h:'Consagração', b:`<ul><li>1949: Prêmio Afonso Arinos (ABL) por <i>O cacto vermelho</i>.</li><li>1969: prêmio internacional em Cannes pelo conto “Antes do baile verde”.</li><li>1985: eleita para a cadeira 16 da Academia Brasileira de Letras, a terceira mulher na instituição.</li><li>2005: Prêmio Camões, o maior da língua portuguesa.</li><li>2016: primeira brasileira indicada ao Nobel de Literatura, pela União Brasileira de Escritores.</li></ul>`},
    {h:'Abril de 2022', b:`<p>Morreu em São Paulo em <b>3 de abril de 2022</b>, aos 103 anos. Muitas notícias da época disseram 98, por causa da data antiga.</p><p>Deixou uma obra marcada pelo mergulho psicológico, pela atmosfera de mistério e por personagens, sobretudo mulheres, observadas por dentro.</p>`}
  ]},
  {k:'obras', n:'Obras', s:[
    {h:'Romances', b:`<table class="etab"><tr><td>1954</td><td><i>Ciranda de pedra</i></td></tr><tr><td>1963</td><td><i>Verão no aquário</i></td></tr><tr><td>1973</td><td><i>As meninas</i>, Prêmio Jabuti, escrito em plena ditadura</td></tr><tr><td>1989</td><td><i>As horas nuas</i></td></tr></table>`},
    {h:'Contos e memórias', b:`<table class="etab"><tr><td>1949</td><td><i>O cacto vermelho</i></td></tr><tr><td>1970</td><td><i>Antes do baile verde</i>, onde está “Venha ver o pôr do sol”</td></tr><tr><td>1977</td><td><i>Seminário dos ratos</i></td></tr><tr><td>1980</td><td><i>A disciplina do amor</i></td></tr><tr><td>1995</td><td><i>A noite escura e mais eu</i></td></tr><tr><td>2000</td><td><i>Invenção e memória</i>, Prêmio Jabuti</td></tr></table>`},
    {h:'Em sala de aula', b:`<p>A Ática reuniu o conto como título da antologia <i>Venha ver o pôr do sol e outros contos</i> (1988), muito usada em escolas e vestibulares.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><img src="img/capa-atica-escolar.jpg" alt="Capa da edição escolar da Ática"><img src="img/capa-atica-especial.jpg" alt="Capa da edição especial da Ática"></div>`}
  ]},
  {k:'conto', n:'O Conto', s:[
    {h:'Um convite', b:`<p>Ricardo pede a Raquel, sua ex-namorada, um último encontro. O lugar escolhido é estranho: um cemitério abandonado no alto de uma ladeira de terra, na periferia da cidade.</p><p>O pretexto está no título. Ele promete mostrar a ela o pôr do sol mais bonito do mundo.</p>`},
    {h:'Onde o conto vive', b:`<p>Publicado em <i>Antes do baile verde</i> (1970) e depois título de uma antologia da Ática (1988). É curto, quase todo feito de diálogo, e se passa em uma única tarde.</p><p>Por isso funciona como uma armadilha: o leitor caminha ao lado de Raquel e só entende o caminho quando ela entende.</p>`},
    {h:'Sem spoiler, por enquanto', b:`<p>Duas pessoas, um portão enferrujado, uma capela coberta de trepadeira, uma escada que desce. E a luz indo embora.</p><p>Quer descobrir o que acontece? Tente o <a href="#misterio" data-close>quiz do mistério</a>.</p>`}
  ]},
  {k:'pers', n:'Personagens', s:[
    {h:'Ricardo', b:`<p>Magro, cabelo crescido e desalinhado, paletó azul-marinho largo demais: tem jeito de estudante. É pobre, mora numa pensão e diz não ter dinheiro.</p><p>Fala com leveza, faz piadas, lembra a infância. Essa leveza é o disfarce. Ele não aceitou o fim do namoro.</p>`},
    {h:'Raquel', b:`<p>Elegante, de luvas, fuma. Terminou com Ricardo e agora está com um homem muito rico e ciumento, por isso tem medo de ser vista.</p><p>Chega irritada com a lama e com o lugar, mas fica. Entre a impaciência e um resto de afeto, ela acompanha o ex até o fim do caminho.</p>`},
    {h:'Maria Emília', b:`<p>A “prima” que Ricardo diz estar enterrada na capela, morta aos quinze anos. Ele afirma que tinha olhos como os de Raquel.</p><p>É uma personagem ausente, só um retrato e uma inscrição. Mas é ela que desmonta a história de Ricardo.</p>`}
  ]},
  {k:'anal', n:'Análise', s:[
    {h:'Os elementos da narrativa', b:`<table class="etab"><tr><td>Narrador</td><td>3ª pessoa, observador; mostra falas e gestos, não o plano de Ricardo</td></tr><tr><td>Tempo</td><td>Cronológico: uma tarde, do sol baixo à noite</td></tr><tr><td>Espaço</td><td>Ladeira, cemitério abandonado, capela, catacumba</td></tr><tr><td>Conflito</td><td>O fim do namoro, o orgulho ferido e a diferença de dinheiro entre os dois</td></tr><tr><td>Linguagem</td><td>Coloquial, quase só diálogo, cheia de duplo sentido</td></tr></table>`},
    {h:'Suspense e símbolo', b:`<table class="etab"><tr><td>Suspense</td><td>Construído por pequenos sinais: o lugar deserto, a insistência, as brincadeiras com a morte, a descida</td></tr><tr><td>Símbolo</td><td>O pôr do sol: fim do dia, do amor e da vida</td></tr><tr><td>Temas</td><td>Amor e desamor, ciúme, vingança, morte, violência contra a mulher</td></tr><tr><td>Desfecho</td><td>Fechado na ação, aberto no sentido: o conto não explica Ricardo</td></tr></table><p style="margin-top:10px">A análise completa está no <a href="#carrossel" data-close>carrossel</a>.</p>`}
  ]},
  {k:'cur', n:'Curiosidades', s:[
    {h:'Cinco anos a mais', b:`<p>Lygia passou a vida declarando 1923 como ano de nascimento, e a própria ABL repetia a data. Só depois da morte dela um genealogista encontrou 1918 na certidão de casamento.</p>`},
    {h:'Entrevistada por Clarice', b:`<p>Em 1977, Clarice Lispector entrevistou Lygia para a revista <i>Manchete</i>. Perguntada sobre os temas do livro novo, ela citou a solidão, o amor e o desamor, e o medo. É a frase que abre este perfil.</p>`},
    {h:'Cinema em casa', b:`<p>Foi casada com o jurista Goffredo Telles Júnior e, depois, com o crítico de cinema Paulo Emílio Salles Gomes. Com Paulo Emílio escreveu um roteiro a partir de <i>Dom Casmurro</i>, publicado como <i>Capitu</i>.</p>`},
    {h:'Leituras de hoje', b:`<p>Artigos acadêmicos recentes leem “Venha ver o pôr do sol” como uma representação de feminicídio, outros como conto gótico ou como releitura do mito da Medusa, a que transforma em pedra. A mesma história sustenta todas essas leituras.</p>`}
  ]}
];


const POSTS = [
  {t:'Quem foi Lygia Fagundes Telles?', sub:'1918 – 2022', img:'img/lygia.jpg', likes:2841,
   c:`<p>Lygia nasceu em São Paulo em 1918 e morreu na mesma cidade em 2022, aos 103 anos. Estreou com contos em 1938 e escreveu por mais de setenta anos: romances como <i>Ciranda de pedra</i> (1954) e <i>As meninas</i> (1973), coletâneas como <i>Antes do baile verde</i> (1970) e <i>Seminário dos ratos</i> (1977), memórias em <i>Invenção e memória</i> (2000).</p><p>Não é uma modernista de 1922. Lygia pertence à prosa que veio depois: intimista, urbana, interessada no que se passa por dentro das pessoas. A crítica fala em um realismo atravessado pelo estranho, onde o cotidiano de repente mostra uma fresta de fantástico ou de horror.</p><p>Foi a terceira mulher eleita para a ABL (1985), recebeu o Camões em 2005 e foi a primeira brasileira indicada ao Nobel, em 2016.</p>`,
   tags:'#LygiaFagundesTelles #LiteraturaBrasileira #DamaDaLiteratura',
   cm:[['ana.le.contos','Gostei de saber que ela era advogada e escrevia ao mesmo tempo. Dá para sentir esse olhar de quem observa as pessoas com atenção.'],['tiago.relê','A história do ano de nascimento é quase um conto dela: uma verdade guardada por décadas.']]},
  {t:'Venha ver o pôr do sol', sub:'Antes do baile verde, 1970', art:{t:.3,seed:3,tree:'r',graves:9,chapel:true,cx:.32}, likes:3310,
   c:`<p>Publicado em <i>Antes do baile verde</i> (1970) e depois título de uma antologia escolar da Ática (1988), o conto cabe em poucas páginas e em uma única tarde.</p><p>Ricardo convence Raquel a encontrá-lo uma última vez. Ela sobe uma ladeira de lama na periferia, onde crianças brincam de roda, e descobre que o ponto de encontro é um cemitério abandonado. A justificativa dele parece romântica: de lá se vê o pôr do sol mais bonito do mundo.</p><p>O título é um convite no imperativo, e é justamente isso que inquieta. Quem convida decide o caminho. Desde a primeira linha, o leitor está na posição de Raquel: aceitou o convite sem saber para onde ele leva.</p>`,
   tags:'#VenhaVerOPorDoSol #Conto #Suspense',
   cm:[['bia.marginalia','Reli depois de saber o final e o título ficou outro. “Venha ver” vira uma ordem.'],['leo.quinto.ano','O fato de ser em 1970 me fez pensar no clima de medo da época, mas o conto não fala disso diretamente.']]},
  {t:'Ricardo e Raquel', sub:'Personagens', art:{t:.45,seed:8,tree:'l',figures:true,graves:4}, likes:2976,
   c:`<p><b>Ricardo</b> é magro, de cabelo crescido, num paletó azul-marinho folgado; tem cara de estudante e diz não ter dinheiro nem lugar para receber alguém, porque mora numa pensão. Ele brinca o tempo todo, e é essa leveza que confunde.</p><p><b>Raquel</b> chega de táxi até onde dá, de luvas, fumando, irritada com a lama. Está com um homem muito rico e ciumento e teme ser vista com o ex. Ainda assim, vai.</p><p>O conflito entre os dois é afetivo e social. O namoro acabou, e entre os motivos está a falta de dinheiro. O que para ela é uma página virada, para ele é uma ferida. O conto nunca mostra os pensamentos dele: só sabemos de Ricardo o que ele quer mostrar.</p>`,
   tags:'#Personagens #RicardoERaquel #AnáliseLiterária',
   cm:[['ju.lendo.tudo','A Raquel não é ingênua, ela desconfia o tempo todo. O problema é que ela desconfia da coisa errada: do lugar, não do Ricardo.'],['caio.notas','Reparem que ele chama a dona da pensão de Medusa. Tem artigo que lê o conto inteiro a partir desse mito.']]},
  {t:'O mistério por trás do final', sub:'Contém spoiler', art:{t:.74,seed:14,gate:true,chapel:true,cx:.66,ck:1.2,graves:6}, likes:4102, spoiler:true,
   c:`<p><b>Atenção: esta legenda revela o final.</b></p><p>O suspense de Lygia não depende de um susto. Ele se acumula em sinais pequenos: o lugar onde ninguém os veria, o portão que range, o mato cobrindo os túmulos, as piadas sobre a morte, a capela tomada pela trepadeira, a escada em caracol que desce para a catacumba.</p><p>Lá embaixo, Ricardo acende um fósforo e mostra o retrato da “prima” Maria Emília. Raquel lê a inscrição: a menina nasceu em 1800 e alguma coisa, morreu há mais de cem anos. Não podia ser prima dele. Quando ela entende a mentira, já é tarde: Ricardo sobe, tranca a grade, guarda a chave e vai embora. Os gritos dela vão sumindo atrás dele.</p><p>O narrador em terceira pessoa nunca entra na cabeça de Ricardo. Por isso a revelação chega para nós ao mesmo tempo que para Raquel.</p>`,
   tags:'#Suspense #Desfecho #Spoiler',
   cm:[['mari.e.livros','A data no retrato é genial porque estava ali o tempo todo. A pista é dada por um morto.'],['pedro.h.lit','O pior é que ele acende um cigarro e desce a ladeira como se nada tivesse acontecido. As crianças continuam na roda.']]},
  {t:'O simbolismo do pôr do sol', sub:'Luz que vai embora', img:'img/por-do-sol.jpg', likes:3658,
   c:`<p>O pôr do sol é a passagem entre o dia e a noite, e o conto inteiro acontece nessa passagem. A luz vai diminuindo à medida que os dois entram no cemitério e descem à catacumba. A tarde que escurece acompanha o caminho de Raquel em direção ao fim.</p><p>Há pelo menos três finais no título: o fim do dia, o fim do amor e o fim da vida. Pesquisadores também leem Raquel como o próprio sol que se põe, e Ricardo como a escuridão que chega.</p><p>O pôr do sol prometido é a isca. O espetáculo que Ricardo oferece não é a paisagem, é o desaparecimento.</p>`,
   tags:'#Simbolismo #PôrDoSol #Interpretação',
   cm:[['lu.crepúsculo','Nunca mais vou ler “o pôr do sol mais bonito do mundo” do mesmo jeito.'],['rafa.estuda','Interessante que a escada em caracol desce. O movimento do conto é de queda, igual ao sol.']]},
  {t:'Reflexão literária', sub:'Amor, posse e silêncio', art:{t:.96,seed:27,graves:16,tree:'r',tx:.78}, likes:2519,
   c:`<p>“Venha ver o pôr do sol” fala de um homem que não aceita ser deixado. O amor de Ricardo é posse: se Raquel não é dele, não será de mais ninguém. Leituras recentes chamam pelo nome o que o conto mostra: violência contra a mulher, feminicídio.</p><p>O conto também fala de classe. Ricardo, pobre, se sente trocado por dinheiro. Isso explica o ressentimento, mas não justifica nada, e Lygia não oferece desculpa ao personagem.</p><p>Por fim, fala de solidão e indiferença. No começo e no fim, crianças brincam de roda na rua. O mundo continua igual enquanto alguém desaparece a poucos metros. Lygia escreveu um conto de suspense, mas o horror maior é como tudo parece normal.</p>`,
   tags:'#Reflexão #Temas #LiteraturaEComunidade',
   cm:[['nanda.lê','O conto tem mais de 50 anos e parece notícia de hoje. Isso assusta mais do que o cemitério.'],['gui.margem','A roda das crianças no começo e no fim é como uma moldura. A vida em volta nem percebe.']]},
  {t:'Anatomia de um convite', sub:'Carrossel · 8 slides', art:{t:.55,seed:33,tree:'l',graves:8}, icon:'car', go:'#carrossel'},
  {t:'Um conto, um encontro, um mistério', sub:'Reels · 60 s', art:{t:.62,seed:41,gate:true,graves:5}, icon:'reel', go:'#reels'},
  {t:'As edições da Ática', sub:'O conto na escola', img:'img/capa-atica-especial.jpg', likes:1874,
   c:`<p>Na escola, muita gente conhece o conto pelas edições da Ática de <i>Venha ver o pôr do sol e outros contos</i>, lançada em 1988 e reeditada várias vezes, inclusive em edição escolar e edição especial.</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0"><img src="img/capa-atica-escolar.jpg" alt="Capa da edição escolar"><img src="img/capa-atica-especial.jpg" alt="Capa da edição especial"></div><p>Repare como as duas capas escolhem o cemitério, a árvore e o céu alaranjado: os mesmos elementos que este perfil usa como identidade visual.</p>`,
   tags:'#Edições #LeituraNaEscola',
   cm:[['dani.capas','A capa com a árvore e os túmulos já entrega o clima sem contar nada.'],['prof.simulado','Bom lembrar: o conto saiu primeiro em Antes do baile verde, em 1970.']]}
];

const heart = '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>';
const AVC = ['#e8742a','#d9c3a0','#f2b266','#c45a3a','#e9a27a'];

const SL = [
  {h:'Apresentação do conto', b:`<p>“Venha ver o pôr do sol” é um conto de Lygia Fagundes Telles publicado em <i>Antes do baile verde</i> (1970). Tem dois personagens, Ricardo e Raquel, ex-namorados, e um único encontro numa tarde.</p><p>O título é um convite. O conto é o que acontece com quem aceita.</p>`, art:{t:.25,seed:3,tree:'r',graves:6}},
  {h:'Contexto da narrativa', b:`<p>Em 1970, Lygia já era uma autora premiada, ligada à prosa intimista e psicológica que se firmou no Brasil depois de 1945. O livro sai em plena ditadura militar; a crítica nota no conto um ambiente de medo e de machismo que não é nomeado, mas pesa.</p><p>Hoje o conto é lido também como retrato de violência contra a mulher, tema de vários artigos acadêmicos.</p>`, art:{t:.33,seed:9,graves:3}},
  {h:'Quem são Ricardo e Raquel?', b:`<p><b>Ricardo:</b> pobre, de paletó largo e jeito de estudante, mora numa pensão. Brincalhão, nostálgico, insistente.</p><p><b>Raquel:</b> elegante, de luvas e cigarro, agora com um homem rico e ciumento. Impaciente, desconfiada, mas presa a um resto de afeto.</p><p>Entre eles: um namoro de cerca de um ano, terminado por ela, e a diferença de dinheiro.</p>`, art:{t:.42,seed:8,tree:'l',figures:true}},
  {h:'Características do narrador', b:`<p>Narrador em <b>terceira pessoa</b>, observador. Ele mostra falas, gestos e o cenário, quase como uma câmera, e quase todo o texto é diálogo.</p><p>O que ele não mostra é decisivo: os pensamentos de Ricardo. Sem acesso ao plano, o leitor sabe tanto quanto Raquel. É esse limite de foco que produz o suspense e a surpresa.</p>`, art:{t:.5,seed:12,graves:8}},
  {h:'Espaço e atmosfera', paper:true, b:`<div class="ex"><q>Ela subiu sem pressa a tortuosa ladeira.</q><small>Frase de abertura. TELLES, <i>Antes do baile verde</i>, Companhia das Letras, p. 135, conforme Zaratin (2016).</small></div><p>“Sem pressa” mostra uma Raquel tranquila, sem suspeita. “Tortuosa” anuncia um caminho cheio de curvas, como as intenções de Ricardo. E o verbo subir marca a travessia: da cidade com crianças brincando para o cemitério abandonado.</p><p>Depois vêm o portão enferrujado, o mato rasteiro, os retratos desbotados, a capela coberta de trepadeira e a escada em caracol. O espaço vai se fechando até virar prisão.</p>`},
  {h:'Construção do suspense', b:`<p>Lygia distribui sinais que só pesam na releitura: Ricardo escolhe um lugar onde ninguém os veria; insiste em entrar; brinca com a morte; usa palavras carinhosas que, no cemitério, ganham duplo sentido.</p><p>A tensão sobe em degraus: o portão, a capela, a escada, o fósforo aceso, a inscrição. O leitor sente que algo está errado antes de saber o quê.</p>`, art:{t:.68,seed:14,chapel:true,cx:.6,gate:true}},
  {h:'Simbolismo do pôr do sol', b:`<p>O pôr do sol é o fim do dia, do namoro e da vida de Raquel. A luz diminui à medida que ela desce, e a noite cai quando a grade se fecha.</p><p>Outros símbolos: a escada em caracol, descida ao mundo dos mortos; a chave, o controle de Ricardo; o retrato de Maria Emília, um rosto do passado que revela a mentira.</p>`, art:{t:.82,seed:19,tree:'r',graves:10}},
  {h:'Interpretação do desfecho', b:`<p><i>Spoiler.</i> Raquel lê a data na inscrição: Maria Emília morreu há mais de cem anos, não podia ser prima de Ricardo. Ele tranca a grade, guarda a chave e vai embora; os gritos dela se perdem. Na saída, ele acende um cigarro, e as crianças ainda brincam de roda.</p><p>O final é fechado na ação e aberto no sentido: vingança, ciúme, orgulho ferido, feminicídio. O conto não explica Ricardo, e é esse silêncio que fica com o leitor.</p>`, art:{t:.97,seed:27,graves:14}}
];

const CLUES = [
  ['A ladeira','Uma rua de terra na periferia. Crianças brincam de roda lá embaixo.'],
  ['O portão','Ferro enferrujado, dobradiças que gemem. O cemitério está abandonado.'],
  ['O pretexto','Ele promete o pôr do sol mais bonito do mundo. Só precisa entrar.'],
  ['A capela','Coberta de trepadeira. No chão, uma grade e uma escada em caracol que desce.'],
  ['O retrato','Maria Emília, a “prima”, morta aos quinze anos. Embaixo do nome, uma data.']
];
const QS = [
  {q:'Onde Ricardo marca o último encontro com Raquel?', o:['Na pensão onde ele mora','Num cemitério abandonado no alto de uma ladeira','Numa praça movimentada do centro','Na casa do novo namorado dela'], a:1, e:'Ricardo escolhe um cemitério abandonado na periferia. Ele diz que é o lugar mais discreto possível, por causa do ciúme do namorado rico de Raquel. Discreto demais: ali ninguém ouviria nada.'},
  {q:'Que promessa dá nome ao conto e convence Raquel a entrar?', o:['Devolver cartas antigas','Contar um segredo de família','Mostrar o pôr do sol mais bonito do mundo','Apresentar a mãe dele'], a:2, e:'O título é a isca. O pôr do sol prometido funciona como pretexto e como símbolo: o fim do dia anuncia outros fins.'},
  {q:'Que contraste aproxima e afasta os dois personagens?', o:['Ela é muito mais velha que ele','Ele é pobre e ela agora está com um homem muito rico','Ela é do interior e ele da capital','Ele é famoso e ela é desconhecida'], a:1, e:'Ricardo mora numa pensão e diz não ter dinheiro; Raquel namora um homem riquíssimo e ciumento. A diferença social atravessa o ressentimento de Ricardo.'},
  {q:'Por que o leitor não percebe o plano de Ricardo antes de Raquel?', o:['Porque o narrador em 3ª pessoa mostra falas e gestos, mas não os pensamentos dele','Porque a história é contada pelo próprio Ricardo','Porque o conto começa pelo final','Porque Raquel narra tudo depois'], a:0, e:'O narrador observador fica do lado de fora de Ricardo. Sabemos só o que ele diz e faz, por isso descobrimos a armadilha junto com Raquel.'},
  {q:'Qual pista desmonta a história da “prima” Maria Emília?', o:['A cor do vestido no retrato','A data na inscrição: ela teria morrido há mais de cem anos','O nome da mãe de Ricardo','Um bilhete deixado no altar'], a:1, e:'À luz de um fósforo, Raquel lê que Maria Emília nasceu em 1800 e alguma coisa. Não podia ser prima de Ricardo. A mentira aparece, mas tarde demais.'},
  {q:'Como o conto termina?', o:['Os dois se reconciliam vendo o pôr do sol','Raquel foge e denuncia Ricardo','Ricardo tranca Raquel na catacumba, guarda a chave e vai embora','Ricardo confessa tudo e pede perdão'], a:2, e:'Ricardo fecha a grade, leva a chave e desce a ladeira acendendo um cigarro, enquanto os gritos de Raquel se perdem e as crianças continuam brincando. O final é seco: o narrador não comenta, e o silêncio pesa.'}
];
const END = [
  [6,'Detetive do crepúsculo','Você leu cada sombra do conto. Lygia esconde as pistas à vista, e você encontrou todas.'],
  [4,'Leitor atento','Você percebeu quase todos os sinais. Releia a cena da capela: a data no retrato é a chave de tudo.'],
  [2,'Quase no escuro','Você entrou no cemitério, mas algumas pistas ficaram para trás. Vale reler o conto prestando atenção no que o narrador não diz.'],
  [0,'Ainda na ladeira','Como Raquel, você aceitou o convite sem desconfiar. Leia o conto e tente de novo: o suspense está nos detalhes.']
];

const SC = [
  {tm:'0–10 s', n:'Paisagem ao pôr do sol', v:'Plano aberto de uma ladeira de terra ao fim da tarde; sol baixo atrás de uma árvore; som de crianças brincando ao longe.', tx:'Um conto. Um encontro. Um mistério.', nr:'Ela subiu a ladeira sem pressa. Ainda havia sol.', art:{t:.2,seed:3,tree:'r',tx:.7,tl:.16,hy:.6}},
  {tm:'10–20 s', n:'Ricardo e Raquel', v:'Dois vultos sob a árvore: ele de paletó largo, ela de luvas, cigarro na mão. Cortes rápidos entre os rostos, sem mostrar expressões inteiras.', tx:'Ricardo e Raquel. Ex-namorados.', nr:'Ele pediu um último encontro. Ela, agora com outro, aceitou.', art:{t:.34,seed:8,tree:'l',tx:.2,figures:true,hy:.62}},
  {tm:'20–30 s', n:'O encontro', v:'Close no portão de ferro enferrujado rangendo; a câmera atravessa o portão no lugar de Raquel.', tx:'Por que um cemitério?', nr:'Ele promete o pôr do sol mais bonito do mundo. Só é preciso entrar.', art:{t:.48,seed:14,gate:true,gx:.12,graves:6,hy:.6}},
  {tm:'30–40 s', n:'A atmosfera de mistério', v:'Mato alto sobre túmulos, retratos desbotados, vento nas folhas. A luz laranja começa a ficar vermelha.', tx:'Ninguém mais vem aqui.', nr:'Um lugar discreto, ele diz. Discreto demais?', art:{t:.62,seed:19,graves:16,tree:'r',tx:.85,hy:.6}},
  {tm:'40–50 s', n:'A tensão crescente', v:'Capela coberta de trepadeira; uma escada em caracol desce no escuro; um fósforo se acende diante de um retrato.', tx:'Leia a data.', nr:'Um retrato. Um nome. Uma data. Alguma coisa não fecha.', art:{t:.78,seed:27,chapel:true,cx:.5,ck:1.6,graves:4,hy:.62}},
  {tm:'50–60 s', n:'Reflexão sobre o desfecho', v:'O céu fica quase preto; ao longe, crianças continuam a roda. Tela escura com o título do conto e o nome da autora.', tx:'O que termina quando o sol se põe?', nr:'Lygia não explica. Ela deixa você no escuro. Leia o conto.', art:{t:.97,seed:33,graves:12,hy:.62}}
];

const STA = [{t:.4,seed:8,tree:'l',tx:.2,figures:true,hy:.72},{t:.66,seed:14,gate:true,graves:8,hy:.72},{t:.88,seed:27,chapel:true,cx:.55,ck:1.4,graves:6,hy:.74}];
const poll = {o:['Sim, ele só queria conversar','Não, desde o começo há algo errado'], base:[118, 402], v:-1};
const QQ = {o:['Narrador em 1ª pessoa que confessa o crime','Narrador em 3ª pessoa, quase só diálogo e suspense crescente','Narrativa em versos rimados','História contada do fim para o começo'], a:1, v:-1};
const ELEM = {'O cemitério':'O espaço abandonado isola Raquel: ninguém vê, ninguém ouve.','A chave':'Símbolo do controle de Ricardo: quem tem a chave decide quem sai.','O narrador':'Sem acesso aos pensamentos de Ricardo, o leitor fica tão no escuro quanto Raquel.','A data no túmulo':'A pista que revela a mentira, colocada à vista desde o retrato.'};

const CM = [
  ['leitora.de.contos','O narrador nunca entra na cabeça do Ricardo. A gente só vê o que ele fala e faz, e por isso as brincadeiras dele parecem inofensivas até a capela.'],
  ['joao.e.a.roda','As crianças brincando de roda aparecem no começo e no fim. A vida continua lá embaixo enquanto a Raquel fica presa. Isso me deu mais arrepio que o cemitério.'],
  ['mari.leituras','A data no retrato de Maria Emília é a pista que desmonta tudo. Ela teria morrido mais de cem anos antes, então nunca foi prima dele.'],
  ['prof.simulado','O título é convite e armadilha ao mesmo tempo. O pôr do sol prometido vira metáfora do fim: do dia, do namoro e da vida de Raquel.']
];
