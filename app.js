{
/* ---------- Ícones ---------- */
const I = {
  heart:'<svg class="ico" viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
  com:'<svg class="ico" viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-4.2A8.5 8.5 0 1 1 20.5 11.5z"/></svg>',
  send:'<svg class="ico" viewBox="0 0 24 24"><path d="M21 3 3 10.5l7.5 3L14 21z"/><path d="m10.5 13.5 4-4"/></svg>',
  save:'<svg class="ico" viewBox="0 0 24 24"><path d="M6 3h12v18l-6-4.5L6 21z"/></svg>',
  dots:'<svg class="ico" viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>',
  back:'<svg class="ico" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  l:'<svg class="ico" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
  r:'<svg class="ico" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>',
  x:'<svg class="ico" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5 5 19"/></svg>',
  pause:'<svg class="ico" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',
  play:'<svg class="ico" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
  badge:'<svg class="vbadge" viewBox="0 0 24 24"><title>Selo ilustrativo de perfil fictício</title><use href="#vb"/></svg>',
  pin:'<svg class="tag" viewBox="0 0 24 24"><path d="M15 3l6 6-3 1-4 4 .5 4.5L13 20l-4-4-5 5-1-1 5-5-4-4 1.5-1.5L10 10l4-4z"/></svg>',
  car:'<svg class="tag" viewBox="0 0 24 24"><path d="M8 3h13v13h-2V5H8z"/><path d="M3 8h13v13H3z"/></svg>',
  reel:'<svg class="tag" viewBox="0 0 24 24"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm5 6v6l5-3z"/></svg>',
  fh:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/></svg>',
  fc:'<svg viewBox="0 0 24 24"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.2-4.2A8.5 8.5 0 1 1 20.5 11.5z"/></svg>',
  fp:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>'
};
const nf = n => n.toLocaleString('pt-BR');
const AV = '<img src="img/lygia-avatar.jpg" alt="">';
const ME = 'lygia.fagundes.telles';

/* ---------- Publicações extras e ordem da grade ---------- */
const NEW = {
  quiz:{kind:'quiz', t:'Você consegue desvendar o mistério?', sub:'Post interativo · quiz', art:{t:.72,seed:21,chapel:true,cx:.5,ck:1.2,graves:8,tree:'r',tx:.85}, likes:5120, pin:1},
  car:{kind:'car', t:'Anatomia de um convite', sub:'Carrossel · análise em 8 slides', art:{t:.55,seed:33,tree:'l',graves:8}, likes:4433, pin:1,
    c:`<p>Oito slides para ler o conto como um detetive lê uma cena: quem fala, onde se está, o que a luz faz e o que o narrador escolhe não dizer. Deslize para o lado ➡️</p><p>No slide 5, a frase de abertura do conto e o que cada palavra dela prepara.</p>`, tags:'#AnáliseLiterária #VenhaVerOPorDoSol #Carrossel',
    cm:[['vini.anota','O slide do narrador explicou o que eu sentia lendo: eu sabia exatamente o mesmo que a Raquel.'],['clara.marca.texto','“Tortuosa ladeira” já é a história inteira em duas palavras.']]},
  elem:{t:'Os elementos da narrativa', sub:'Resumo para estudar · contém spoiler', art:{t:.5,seed:12,graves:10,tree:'r',tx:.8}, likes:3987,
    c:`<p>Tudo o que a análise do conto pede, numa tabela só. <b>Contém spoiler.</b></p><table class="etab"><tr><td>Contexto</td><td>Publicado em <i>Antes do baile verde</i> (1970), em plena ditadura; prosa intimista e psicológica</td></tr><tr><td>Narrador</td><td>3ª pessoa, observador; mostra falas e gestos, não o plano de Ricardo</td></tr><tr><td>Personagens</td><td>Ricardo, pobre e ressentido; Raquel, elegante, com um namorado rico e ciumento; Maria Emília, ausente</td></tr><tr><td>Espaço</td><td>Ladeira de terra, cemitério abandonado, capela, catacumba</td></tr><tr><td>Tempo</td><td>Cronológico, uma tarde: do sol baixo à noite</td></tr><tr><td>Conflito</td><td>O fim do namoro, o orgulho ferido de Ricardo e a diferença de dinheiro</td></tr><tr><td>Linguagem</td><td>Coloquial, quase só diálogo, cheia de duplo sentido</td></tr><tr><td>Suspense</td><td>Sinais pequenos e crescentes; o leitor sabe tanto quanto Raquel</td></tr><tr><td>Simbolismo</td><td>O pôr do sol, a escada que desce, a chave, o retrato</td></tr><tr><td>Temas</td><td>Amor e desamor, ciúme, vingança, morte, violência contra a mulher</td></tr><tr><td>Desfecho</td><td>Ricardo prende Raquel na catacumba e vai embora: fechado na ação, aberto no sentido</td></tr></table>`,
    tags:'#Resumo #ElementosDaNarrativa #Vestibular', cm:[['bia.marginalia','Salvei para a prova. A linha do desfecho resume bem: a gente sabe o que acontece, mas não o porquê.'],['leo.quinto.ano','Faltava eu entender que o tempo é só uma tarde. Isso deixa tudo mais apertado.']]},
  clarice:{t:'Lygia por Lygia', sub:'Entrevista a Clarice Lispector, 1977', art:{t:.12,seed:5,tree:'l',tx:.25,tl:.15}, likes:3204,
    c:`<p>Em 1977, Clarice Lispector entrevistou Lygia para a revista <i>Manchete</i>. Perguntada sobre como nasce um texto, Lygia falou de imagens, de frases ouvidas por acaso e até de sonhos.</p><p>Sobre o livro que lançava, <i>Seminário dos ratos</i>, disse que os contos giravam em torno dos temas que a acompanhavam desde o começo: a solidão, o amor e o desamor, o medo. Também recusou o rótulo de pessimista e contou que sabia rir de si mesma.</p><p>Os mesmos temas estão em “Venha ver o pôr do sol”: dois solitários, um amor que acabou e um medo que cresce até o fim.</p>`,
    tags:'#LygiaEClarice #Entrevista #Manchete', cm:[['ana.le.contos','Duas gigantes conversando. Queria ter lido essa revista na época.'],['tiago.relê','“A solidão, o amor e o desamor, o medo” podia ser o subtítulo de Venha ver o pôr do sol.']]},
  reel:{kind:'reel', t:'Um conto, um encontro, um mistério', sub:'Reel · 60 s', art:{t:.62,seed:41,gate:true,graves:5}, views:'21,6 mil'}
};
const WHEN = ['Fixado','Fixado','Fixado','2 dias','4 dias','5 dias','1 sem','1 sem','2 sem','2 sem','3 sem','4 sem'];
const DATES = ['9 de dezembro','8 de dezembro','2 de dezembro','7 de dezembro','5 de dezembro','4 de dezembro','2 de dezembro','1 de dezembro','25 de novembro','24 de novembro','18 de novembro','11 de novembro'];
const FEED = [NEW.quiz, NEW.car, Object.assign({pin:1}, POSTS[0]), POSTS[1], POSTS[2], NEW.reel, POSTS[3], POSTS[4], NEW.elem, POSTS[5], NEW.clarice, POSTS[8]];
FEED.forEach((p, i) => { p.when = WHEN[i]; p.date = DATES[i]; p.mine = []; p.liked = false; p.saved = false; });
const tileArt = (p, w, h) => p.img ? `<img src="${p.img}" alt="" loading="lazy">` : `<div class="art">${scene(Object.assign({w, h}, p.art))}</div>`;
$('#grid').innerHTML = FEED.map((p, i) => `<button class="tile" data-i="${i}" aria-label="${esc(p.t)}">${tileArt(p, 300, 400)}<span class="cap"><b>${p.t}</b><small>${p.sub}</small></span>${p.kind === 'reel' ? I.reel : p.kind === 'car' ? I.car : p.pin ? I.pin : ''}<span class="hov" aria-hidden="true">${p.kind === 'reel' ? `<span>${I.fp}${p.views}</span>` : `<span>${I.fh}${nf(p.likes)}</span><span>${I.fc}${p.kind === 'quiz' ? 6 : (p.cm || []).length}</span>`}</span></button>`).join('');

/* ---------- Abas ---------- */
const tabs = $$('.tabs [role=tab]');
const setTab = id => tabs.forEach(t => { const on = t.id === id; t.setAttribute('aria-selected', on); $('#' + t.getAttribute('aria-controls')).hidden = !on; });
tabs.forEach(t => t.addEventListener('click', () => setTab(t.id)));

/* ---------- Sobreposições, toast e seguir ---------- */
let lastFocus = null;
const openOv = o => { if (!o.classList.contains('open')) lastFocus = document.activeElement; o.classList.add('open'); document.body.style.overflow = 'hidden'; };
const closeOv = o => { o.classList.remove('open'); if (o === storyOv) stopStory(); if (o === reelOv) pauseReel(); if (!$('.ov.open')) document.body.style.overflow = ''; if (lastFocus) lastFocus.focus({preventScroll:true}); };
const closeAll = () => $$('.ov.open').forEach(closeOv);
$$('.ov').forEach(o => o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-close]')) closeOv(o); }));
let tT = 0;
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(tT); tT = setTimeout(() => t.classList.remove('show'), 2400); };
let following = false;
const syncFollow = () => {
  $$('.follow').forEach(b => { b.textContent = following ? 'Seguindo' : 'Seguir'; b.classList.toggle('pri', !following); b.setAttribute('aria-pressed', following); });
  $$('.fol').forEach(b => b.textContent = following ? '103.001' : '103 mil');
  $$('.follow-s').forEach(b => b.textContent = following ? 'Seguindo' : 'Seguir');
  $$('.fbtn').forEach(b => b.textContent = following ? 'Seguindo' : 'Seguir');
};
document.addEventListener('click', e => {
  if (e.target.closest('.follow,.follow-s,.fbtn')) { following = !following; syncFollow(); if (following) toast('Você agora segue este perfil fictício.'); return; }
  const tb = e.target.closest('[data-toast]'); if (tb) { toast(tb.dataset.toast); return; }
  const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a) { const m = {'#misterio':'quiz', '#carrossel':'explore', '#referencias':'about', '#reels':'reels'}[a.getAttribute('href')]; if (m) { e.preventDefault(); go(m); } }
});
function go(k) {
  closeAll();
  $$('.si').forEach(s => s.classList.toggle('on', s.dataset.go === k));
  if (k === 'home') { scrollTo({top:0, behavior:'smooth'}); setTab('t-posts'); }
  if (k === 'explore') openPost(1);
  if (k === 'quiz') openPost(0);
  if (k === 'reels') openReel(0);
  if (k === 'stories') openStories('live', 0);
  if (k === 'dm') openDM();
  if (k === 'about') openAbout();
}

/* ---------- Post aberto ---------- */
const postOv = $('#postOv'), pm = $('#pm');
let curPost = -1;
const AVC = ['#e8742a','#d9c3a0','#f2b266','#c45a3a','#e9a27a'];
const crow = (u, txt, i, ago, likes, mine) => `<div class="crow"><span class="a" style="background:${mine ? '#f3e7d3' : AVC[i % AVC.length]}">${esc(u[0].toUpperCase())}</span><div class="t"><p><b>${esc(u)}</b>${esc(txt)}</p><div class="meta"><span>${ago}</span><span>${likes} curtida${likes === 1 ? '' : 's'}</span><button data-toast="Respostas desativadas neste perfil fictício.">Responder</button></div></div><button class="lk" aria-label="Curtir comentário" aria-pressed="false">${I.heart}</button></div>`;
function postMedia(p) {
  if (p.kind === 'car') return `<div class="track" id="track" tabindex="0" aria-label="Carrossel com ${SL.length} slides">${SL.map((s, i) => `<article class="slide${s.paper ? ' paper' : ''}" aria-label="Slide ${i + 1} de ${SL.length}"><span class="n">${i + 1} / ${SL.length}</span><h3>${s.h}</h3>${s.b}${s.art ? `<div class="art" aria-hidden="true">${scene(Object.assign({w:500,h:200,hy:.42,sr:.1}, s.art))}</div>` : ''}</article>`).join('')}</div><button class="carr l" id="cPrev" aria-label="Slide anterior">${I.l}</button><button class="carr r" id="cNext" aria-label="Próximo slide">${I.r}</button><span class="ccount" id="cCount">1/${SL.length}</span><div class="cdots" id="cDots">${SL.map(() => '<i></i>').join('')}</div>`;
  if (p.kind === 'quiz') return `<div class="sky"><div id="skyArt" aria-hidden="true"></div></div><div class="clock"><span>Céu do cemitério</span><b id="clock">17:00</b></div><div class="slider"><label for="timeR">Arraste para fazer o tempo passar</label><input type="range" id="timeR" min="0" max="100" value="0"></div>`;
  return `${p.img ? `<img src="${p.img}" alt="">` : `<div class="art">${scene(Object.assign({w:480,h:600}, p.art))}</div>`}<div class="grad"></div><div class="ttl serif">${p.t}</div>`;
}
function openPost(i) {
  const p = FEED[i]; if (!p) return;
  if (p.kind === 'reel') { openReel(0); return; }
  curPost = i;
  const comments = p.kind === 'quiz' ? '' : `<div class="crow"><span class="a">${AV}</span><div class="t cap-body"><p><b>${ME}</b></p>${p.c}<p class="tags">${p.tags}</p><div class="meta"><span>${p.when}</span></div></div><span></span></div><p class="mut" style="font-size:12px;margin:0 0 14px">Comentários simulados para fins escolares</p>${p.cm.map((c, k) => crow(c[0], c[1], k, ['1 sem','5 d','3 d','2 d'][k % 4], 3 + (c[0].length * 7) % 40)).join('')}<div id="mine">${p.mine.map(t => crow('você', t, 0, 'agora', 0, true)).join('')}</div>`;
  pm.className = 'pm' + (p.kind === 'quiz' ? ' quiz' : '');
  pm.innerHTML = `<div class="mbar"><button data-close aria-label="Voltar">${I.back}</button>${p.kind === 'quiz' ? 'Mistério' : 'Publicação'}</div>
  <div class="media">${postMedia(p)}</div>
  <div class="pr"><div class="phd">${AV}<div class="u">${ME} ${I.badge} <span class="mut">•</span> <button class="fbtn">${following ? 'Seguindo' : 'Seguir'}</button><small>${p.sub}</small></div><button class="sp icb" data-go="about" aria-label="Sobre esta conta">${I.dots}</button></div>
  <div class="pscroll" id="pscroll">${p.kind === 'quiz' ? '<div id="qp" aria-live="polite"></div>' : comments}</div>
  ${p.kind === 'quiz' ? '' : `<div class="pft"><div class="acts"><button class="plk${p.liked ? ' on' : ''}" aria-label="Curtir" aria-pressed="${p.liked}">${I.heart}</button><button id="focusC" aria-label="Comentar">${I.com}</button><button data-toast="Link copiado (simulação)." aria-label="Compartilhar">${I.send}</button><button class="sv sp${p.saved ? ' on' : ''}" aria-label="Salvar" aria-pressed="${p.saved}">${I.save}</button></div><div class="likes" id="likes">${nf(p.likes + (p.liked ? 1 : 0))} curtidas</div><div class="when">${p.date}</div><form class="addc" id="addc"><label for="cIn" class="sr">Adicione um comentário</label><input id="cIn" maxlength="300" placeholder="Adicione um comentário..." autocomplete="off"><button type="submit" disabled>Publicar</button></form></div>`}
  </div>`;
  openOv(postOv);
  if (p.kind === 'car') initCar();
  if (p.kind === 'quiz') renderQ();
  $('#pscroll').scrollTop = 0;
  setTimeout(() => $('.x', postOv).focus({preventScroll:true}), 20);
}
$('#grid').addEventListener('click', e => { const t = e.target.closest('[data-i]'); if (t) openPost(+t.dataset.i); });
const stepPost = d => { let i = curPost; do { i = (i + d + FEED.length) % FEED.length; } while (FEED[i].kind === 'reel'); openPost(i); };
$('#pPrev').addEventListener('click', () => stepPost(-1));
$('#pNext').addEventListener('click', () => stepPost(1));
pm.addEventListener('click', e => {
  const p = FEED[curPost];
  const lk = e.target.closest('.plk'); if (lk) { p.liked = !p.liked; lk.classList.toggle('on', p.liked); lk.setAttribute('aria-pressed', p.liked); $('#likes').textContent = nf(p.likes + (p.liked ? 1 : 0)) + ' curtidas'; return; }
  const sv = e.target.closest('.sv'); if (sv) { p.saved = !p.saved; sv.classList.toggle('on', p.saved); sv.setAttribute('aria-pressed', p.saved); toast(p.saved ? 'Salvo na sua coleção.' : 'Removido dos salvos.'); return; }
  const cl = e.target.closest('.lk'); if (cl) { const on = cl.classList.toggle('on'); cl.setAttribute('aria-pressed', on); return; }
  if (e.target.closest('#focusC')) $('#cIn').focus();
});
pm.addEventListener('dblclick', e => { const p = FEED[curPost]; if (!e.target.closest('.media') || !p || p.kind === 'quiz' || p.liked) return; const lk = $('.plk', pm); if (lk) lk.click(); });
pm.addEventListener('input', e => { if (e.target.id === 'cIn') $('#addc button').disabled = !e.target.value.trim(); });
pm.addEventListener('submit', e => {
  if (e.target.id !== 'addc') return; e.preventDefault();
  const v = $('#cIn').value.trim(); if (!v) return; const p = FEED[curPost]; p.mine.push(v);
  $('#mine').insertAdjacentHTML('beforeend', crow('você', v, 0, 'agora', 0, true)); $('#cIn').value = ''; $('#addc button').disabled = true;
  const s = $('#pscroll'); s.scrollTop = s.scrollHeight;
});

/* ---------- Carrossel ---------- */
let cur = 0;
function initCar() {
  const tr = $('#track'); cur = 0;
  const sync = () => { cur = Math.round(tr.scrollLeft / tr.clientWidth); $$('#cDots i').forEach((d, i) => d.classList.toggle('on', i === cur)); $('#cPrev').hidden = cur === 0; $('#cNext').hidden = cur === SL.length - 1; $('#cCount').textContent = `${cur + 1}/${SL.length}`; };
  tr.addEventListener('scroll', () => requestAnimationFrame(sync), {passive:true});
  $('#cPrev').addEventListener('click', () => goSlide(cur - 1));
  $('#cNext').addEventListener('click', () => goSlide(cur + 1));
  sync();
}
const goSlide = i => { const tr = $('#track'); if (!tr) return; cur = Math.max(0, Math.min(SL.length - 1, i)); tr.scrollTo({left: tr.clientWidth * cur, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth'}); };

/* ---------- Mistério ---------- */
let qs = {step:'intro', opened:[], qi:0, score:0, answered:false, picked:-1};
const drawSky = t => {
  const a = $('#skyArt'); if (!a) return;
  a.innerHTML = scene({w:480,h:600,t,seed:21,tree:'r',tx:.84,tl:.15,graves:12,chapel:true,cx:.36,ck:1.1,sx:.6,hy:.58});
  const m = Math.round(t * 120); $('#clock').textContent = `${17 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; $('#timeR').value = Math.round(t * 100);
};
const progT = () => qs.step === 'end' ? 1 : Math.min(.2, qs.opened.length * .04) + (qs.step === 'quiz' ? (qs.qi + (qs.answered ? 1 : 0)) * .13 : 0);
const stepsBar = () => `<div class="steps" aria-hidden="true">${[...Array(QS.length + 1)].map((_, i) => `<i class="${(qs.step === 'end') || (qs.step === 'quiz' && i <= qs.qi) || (i === 0 && qs.opened.length === CLUES.length) ? 'on' : ''}"></i>`).join('')}</div>`;
function renderQ() {
  const qp = $('#qp'); if (!qp) return;
  if (qs.step === 'intro') qp.innerHTML = `${stepsBar()}<h3 class="qh">Uma tarde, um convite</h3><p>São cinco da tarde. Raquel acaba de subir a ladeira e Ricardo a espera sob uma árvore. Antes das perguntas, examine as cinco pistas do caminho.</p><p class="mut">A cada pista e a cada resposta, o tempo passa e o céu escurece. Você também pode arrastar o controle sobre a imagem.</p><div class="qnav"><button class="btn pri" data-a="clues">Começar investigação</button></div>`;
  if (qs.step === 'clues') { const all = qs.opened.length === CLUES.length; qp.innerHTML = `${stepsBar()}<h3 class="qh">As pistas</h3><p class="mut">Toque em cada cartão para revelar. ${qs.opened.length}/${CLUES.length} encontradas.</p><div class="clues">${CLUES.map((c, i) => { const o = qs.opened.includes(i); return `<button class="clue${o ? ' open' : ''}" data-c="${i}" aria-expanded="${o}"><b>${c[0]}</b><span>${o ? c[1] : 'Toque para revelar'}</span></button>`; }).join('')}</div><div class="qnav"><button class="btn pri" data-a="quiz" ${all ? '' : 'disabled style="opacity:.4"'}>Ir para as perguntas</button></div>`; }
  if (qs.step === 'quiz') { const Q = QS[qs.qi]; qp.innerHTML = `${stepsBar()}<p class="mut">Pergunta ${qs.qi + 1} de ${QS.length} · ${qs.score} acerto${qs.score === 1 ? '' : 's'}</p><h3 class="qh">${Q.q}</h3><div class="opts">${Q.o.map((o, i) => `<button class="opt${qs.answered ? (i === Q.a ? ' ok' : i === qs.picked ? ' bad' : '') : ''}" data-o="${i}" ${qs.answered ? 'disabled' : ''}>${o}</button>`).join('')}</div>${qs.answered ? `<div class="fb"><b>${qs.picked === Q.a ? 'Isso mesmo.' : 'Não foi bem assim.'}</b>${Q.e}</div><div class="qnav"><button class="btn pri" data-a="next">${qs.qi < QS.length - 1 ? 'Próxima pergunta' : 'Ver resultado'}</button></div>` : ''}`; }
  if (qs.step === 'end') { const r = END.find(x => qs.score >= x[0]); qp.innerHTML = `${stepsBar()}<p class="mut">Anoiteceu no cemitério.</p><div class="score">${qs.score}/${QS.length}</div><h3 class="qh">${r[1]}</h3><p>${r[2]}</p><div class="qnav"><button class="btn pri" data-a="restart">Jogar de novo</button><button class="btn" data-go="explore">Ler a análise</button></div>`; }
  drawSky(progT());
}
pm.addEventListener('click', e => {
  if (!$('#qp')) return;
  const a = e.target.closest('[data-a]'), c = e.target.closest('[data-c]'), o = e.target.closest('[data-o]');
  if (c) { const i = +c.dataset.c; if (!qs.opened.includes(i)) qs.opened.push(i); renderQ(); const nb = $(`[data-c="${i}"]`); if (nb) nb.focus(); return; }
  if (o && !qs.answered) { qs.picked = +o.dataset.o; qs.answered = true; if (qs.picked === QS[qs.qi].a) qs.score++; renderQ(); const f = $('.fb'); if (f) f.scrollIntoView({block:'nearest'}); return; }
  if (!a) return; const v = a.dataset.a;
  if (v === 'clues') qs.step = 'clues';
  if (v === 'quiz') { qs.step = 'quiz'; qs.qi = 0; qs.answered = false; }
  if (v === 'next') { if (qs.qi < QS.length - 1) { qs.qi++; qs.answered = false; qs.picked = -1; } else qs.step = 'end'; }
  if (v === 'restart') qs = {step:'intro', opened:[], qi:0, score:0, answered:false, picked:-1};
  renderQ(); $('#pscroll').scrollTop = 0;
});
let skyRaf = 0;
pm.addEventListener('input', e => { if (e.target.id === 'timeR') { cancelAnimationFrame(skyRaf); skyRaf = requestAnimationFrame(() => drawSky(e.target.value / 100)); } });

/* ---------- Stories ---------- */
const storyOv = $('#storyOv'), sf = $('#sframe');
const STA2 = [{t:.4,seed:8,tree:'l',tx:.2,figures:true,hy:.78},{t:.66,seed:14,gate:true,graves:8,hy:.8},{t:.88,seed:27,chapel:true,cx:.55,ck:1.4,graves:6,hy:.8}];
const HLART = [{t:.15,seed:5,tree:'r',hy:.8},{t:.3,seed:9,graves:4,hy:.82},{t:.45,seed:3,tree:'l',graves:6,hy:.8},{t:.4,seed:8,figures:true,tree:'r',hy:.8},{t:.7,seed:14,chapel:true,cx:.5,hy:.82},{t:.9,seed:27,graves:10,hy:.82}];
const poll = {o:['Sim, ele só queria conversar','Não, desde o começo há algo errado'], base:[118, 402], v:-1};
const QQ = {o:['Narrador em 1ª pessoa que confessa o crime','Narrador em 3ª pessoa, quase só diálogo e suspense crescente','Narrativa em versos rimados','História contada do fim para o começo'], a:1, v:-1};
let qAns = '';
const LIVE = [
  {ago:'3 h', interactive:() => poll.v >= 0, body:() => { const tot = poll.base[0] + poll.base[1] + (poll.v >= 0 ? 1 : 0), pct = i => Math.round((poll.base[i] + (poll.v === i ? 1 : 0)) / tot * 100); return `<h3>Você acredita nas intenções de Ricardo?</h3><div class="stk" role="group" aria-label="Enquete"><div class="tag">Enquete</div>${poll.o.map((o, i) => `<button class="sopt" data-poll="${i}" ${poll.v >= 0 ? 'disabled' : ''}><span class="fill" data-w="${poll.v >= 0 ? pct(i) : 0}"></span><span><span>${o}</span>${poll.v >= 0 ? `<b>${pct(i)}%</b>` : ''}</span></button>`).join('')}${poll.v >= 0 ? `<p class="smsg">${poll.v === 1 ? 'Como a maioria, você desconfiou. O conto recompensa essa leitura atenta.' : 'Raquel também deu uma chance. O conto mostra o preço de confiar em quem não aceita um não.'}</p>` : ''}<p class="smsg" style="font-size:12px;opacity:.7">Votos simulados + o seu</p></div>`; }},
  {ago:'2 h', interactive:() => !!qAns, body:() => `<h3>Qual elemento do conto mais contribui para o suspense?</h3><div class="stk"><div class="tag">Faça uma pergunta… ou responda</div>${qAns ? `<p class="smsg"><b>Sua resposta:</b> ${esc(qAns)}</p><p class="smsg">${ELEM[qAns] || 'Boa! Todo elemento que retarda a revelação aumenta o suspense.'}</p><button class="sopt" data-qreset>Responder de novo</button>` : `<form id="qForm" style="display:grid;gap:8px"><label for="qIn" class="smsg">Escreva ou escolha:</label><input id="qIn" maxlength="80" placeholder="Ex.: o portão enferrujado"><div class="chips">${Object.keys(ELEM).map(k => `<button type="button" data-chip="${k}">${k}</button>`).join('')}</div><button class="sopt" type="submit" style="text-align:center">Enviar</button></form>`}</div>`},
  {ago:'1 h', interactive:() => QQ.v >= 0, body:() => `<h3>Qual é a principal característica da narrativa?</h3><div class="stk" role="group" aria-label="Quiz"><div class="tag">Quiz</div>${QQ.o.map((o, i) => `<button class="sopt${QQ.v >= 0 ? (i === QQ.a ? ' ok' : i === QQ.v ? ' bad' : '') : ''}" data-qq="${i}" ${QQ.v >= 0 ? 'disabled' : ''}><span><span>${o}</span>${QQ.v >= 0 && i === QQ.a ? '<b>✓</b>' : ''}</span></button>`).join('')}${QQ.v >= 0 ? `<p class="smsg">${QQ.v === QQ.a ? 'Acertou!' : 'Quase.'} O narrador observador e o diálogo escondem o plano de Ricardo até o fim.</p>` : ''}</div>`}
];
const ELEM = {'O cemitério':'O espaço abandonado isola Raquel: ninguém vê, ninguém ouve.','A chave':'Símbolo do controle de Ricardo: quem tem a chave decide quem sai.','O narrador':'Sem acesso aos pensamentos de Ricardo, o leitor fica tão no escuro quanto Raquel.','A data no túmulo':'A pista que revela a mentira, colocada à vista desde o retrato.'};
let ss = {set:'live', h:0, i:0, el:0, t0:0, paused:false, raf:0, dur:10000};
const frames = () => ss.set === 'live' ? LIVE : HL[ss.h].s;
const isLiveWaiting = () => ss.set === 'live' && !LIVE[ss.i].interactive();
function renderStory() {
  const f = frames(), live = ss.set === 'live', fr = f[ss.i];
  const art = live ? STA2[ss.i] : HLART[ss.h];
  sf.innerHTML = `<div class="art" aria-hidden="true">${scene(Object.assign({w:360,h:640}, art))}</div><div class="shade"></div>
  <div class="segs">${f.map((_, k) => `<i><b style="width:${k < ss.i ? 100 : 0}%"></b></i>`).join('')}</div>
  <div class="shd">${AV}<span>${live ? ME : HL[ss.h].n} <small>${live ? fr.ago : 'Destaque'}</small></span><span class="sp"></span><button id="sPause" aria-label="${ss.paused ? 'Continuar' : 'Pausar'}">${ss.paused ? I.play : I.pause}</button><button data-close aria-label="Fechar">${I.x}</button></div>
  <button class="tapl" aria-label="Anterior"></button><button class="tapr" aria-label="Próximo"></button>
  <div class="sbody">${live ? fr.body() : `<h3>${fr.h}</h3><div class="txt">${fr.b.replace(/<table class="etab"/g, '<table class="etab light"')}</div>`}</div>
  <div class="sfoot"><form id="sReply"><label for="sIn" class="sr">Responder</label><input id="sIn" placeholder="Responder a ${ME}..." autocomplete="off"></form><button class="slk" aria-label="Curtir story">${I.heart}</button><button data-toast="Story compartilhado (simulação)." aria-label="Enviar">${I.send}</button></div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => $$('.sopt .fill', sf).forEach(x => x.style.width = x.dataset.w + '%')));
}
const segBar = () => $$('.segs b', sf)[ss.i];
function sTick(now) {
  if (!storyOv.classList.contains('open')) return;
  if (!ss.paused && !isLiveWaiting()) {
    ss.el += now - ss.t0;
    const b = segBar(); if (b) b.style.width = Math.min(100, ss.el / ss.dur * 100) + '%';
    if (ss.el >= ss.dur) { sStep(1); }
  }
  ss.t0 = now; ss.raf = requestAnimationFrame(sTick);
}
function sStep(d) {
  ss.el = 0; ss.i += d;
  if (ss.i < 0) { if (ss.set === 'hl' && ss.h > 0) { ss.h--; ss.i = HL[ss.h].s.length - 1; } else ss.i = 0; }
  if (ss.i >= frames().length) {
    if (ss.set === 'hl' && ss.h < HL.length - 1) { ss.h++; ss.i = 0; }
    else { if (ss.set === 'live') markSeen(); closeOv(storyOv); return; }
  }
  ss.dur = ss.set === 'live' ? 6000 : 11000;
  renderStory();
}
function openStories(set, idx) {
  ss.set = set === 'live' ? 'live' : 'hl'; ss.h = set === 'live' ? 0 : idx; ss.i = set === 'live' ? idx : 0; ss.el = 0; ss.paused = false; ss.dur = ss.set === 'live' ? 6000 : 11000;
  renderStory(); openOv(storyOv); ss.t0 = performance.now(); cancelAnimationFrame(ss.raf); ss.raf = requestAnimationFrame(sTick);
}
function stopStory() { cancelAnimationFrame(ss.raf); }
const markSeen = () => { $('#avatar').classList.add('seen'); const n = $('#avatar .new'); if (n) n.remove(); };
const setPause = p => { ss.paused = p; const b = $('#sPause'); if (b) { b.innerHTML = p ? I.play : I.pause; b.setAttribute('aria-label', p ? 'Continuar' : 'Pausar'); } };
sf.addEventListener('click', e => {
  if (e.target.closest('.tapl')) { sStep(-1); return; }
  if (e.target.closest('.tapr')) { sStep(1); return; }
  if (e.target.closest('#sPause')) { setPause(!ss.paused); return; }
  const lk = e.target.closest('.slk'); if (lk) { lk.classList.toggle('on'); return; }
  const p = e.target.closest('[data-poll]'), q = e.target.closest('[data-qq]'), ch = e.target.closest('[data-chip]');
  if (p) { poll.v = +p.dataset.poll; ss.el = 0; renderStory(); }
  if (q) { QQ.v = +q.dataset.qq; ss.el = 0; renderStory(); }
  if (ch) { qAns = ch.dataset.chip; ss.el = 0; renderStory(); }
  if (e.target.closest('[data-qreset]')) { qAns = ''; renderStory(); }
});
sf.addEventListener('submit', e => {
  e.preventDefault();
  if (e.target.id === 'qForm') { const v = $('#qIn').value.trim(); if (!v) { $('#qIn').focus(); return; } qAns = v; ss.el = 0; renderStory(); }
  if (e.target.id === 'sReply') { const v = $('#sIn').value.trim(); if (!v) return; $('#sIn').value = ''; $('#sIn').blur(); toast('Resposta enviada (simulação).'); }
});
sf.addEventListener('focusin', e => { if (e.target.matches('input')) setPause(true); });
sf.addEventListener('focusout', e => { if (e.target.matches('input')) setPause(false); });
let holdT = 0;
sf.addEventListener('pointerdown', e => { if (e.target.closest('button,input,a,.stk,.txt')) return; holdT = setTimeout(() => setPause(true), 220); });
sf.addEventListener('pointerup', () => { if (holdT) { clearTimeout(holdT); holdT = 0; if (ss.paused && !$('#sIn:focus')) setPause(false); } });
$('#sPrev').addEventListener('click', () => sStep(-1));
$('#sNext').addEventListener('click', () => sStep(1));
$('#avatar').addEventListener('click', () => openStories('live', 0));
$('#hls').innerHTML = HL.map((h, i) => `<button data-hl="${i}" aria-label="Destaque ${h.n}"><span class="c"><span><svg viewBox="0 0 24 24">${ICONS[h.k]}</svg></span></span><em>${h.n}</em></button>`).join('');
$('#hls').addEventListener('click', e => { const b = e.target.closest('[data-hl]'); if (b) openStories('hl', +b.dataset.hl); });
$('#sgrid').innerHTML = LIVE.map((s, i) => `<button class="tile reel" data-s="${i}" aria-label="Story ${i + 1}">${tileArt({art:STA2[i]}, 270, 480)}<span class="cap"><b>${['Enquete','Caixa de perguntas','Quiz'][i]}</b><small>Story interativo</small></span></button>`).join('');
$('#sgrid').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) openStories('live', +b.dataset.s); });

/* ---------- Reels ---------- */
const reelOv = $('#reelOv');
const reelArt = SC.map(s => scene(Object.assign({w:360,h:640}, s.art)));
$('#scenes').innerHTML = SC.map((s, i) => `<button class="scn" data-sc="${i}"><span class="tm">Cena ${i + 1} · ${s.tm}</span><b>${s.n}</b><span><i>Visual:</i> ${s.v}</span><span><i>Texto na tela:</i> “${s.tx}”</span><span><i>Narração:</i> “${s.nr}”</span></button>`).join('');
$('#rgrid').innerHTML = SC.map((s, i) => `<button class="tile reel" data-r="${i}" aria-label="Assistir a partir da cena ${i + 1}">${tileArt({art:s.art}, 270, 480)}<span class="cap"><b>Cena ${i + 1} · ${s.n}</b><small>${s.tm}</small></span><span class="views">${I.fp}${['21,6 mil','14,2 mil','12,9 mil','11,3 mil','10,8 mil','9,7 mil'][i]}</span></button>`).join('');
$('#rgrid').addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) openReel(+b.dataset.r); });
let rs = {i:-1, el:0, start:0, playing:false, raf:0};
const showScene = i => {
  if (i === rs.i) return; rs.i = i; $('#rArt').innerHTML = reelArt[i];
  const c = $('#rCap'); c.style.opacity = 0; setTimeout(() => { c.textContent = SC[i].tx; c.style.opacity = 1; }, 160);
  $('#rNar').textContent = SC[i].nr;
  $$('.scn').forEach((b, k) => b.classList.toggle('on', k === i));
};
const rTick = now => {
  if (!rs.playing) return;
  const el = rs.el + (now - rs.start) / 1000;
  showScene(Math.min(5, Math.floor(el / 10)));
  $('#rBar').style.width = Math.min(100, el / 60 * 100) + '%';
  if (el >= 60) { rs.playing = false; rs.el = 0; $('#rPlay').classList.remove('hide'); return; }
  rs.raf = requestAnimationFrame(rTick);
};
const playReel = (from = rs.el) => { rs.el = from; rs.start = performance.now(); rs.playing = true; $('#rPlay').classList.add('hide'); $('#rPlay').setAttribute('aria-label', 'Pausar'); showScene(Math.min(5, Math.floor(from / 10))); cancelAnimationFrame(rs.raf); rs.raf = requestAnimationFrame(rTick); };
function pauseReel() { if (!rs.playing) return; rs.el += (performance.now() - rs.start) / 1000; rs.playing = false; cancelAnimationFrame(rs.raf); $('#rPlay').classList.remove('hide'); $('#rPlay').setAttribute('aria-label', 'Reproduzir'); }
function openReel(i) { rs.i = -1; showScene(i); $('#rBar').style.width = i / 6 * 100 + '%'; $('#script').hidden = innerWidth <= 1100; openOv(reelOv); playReel(i * 10); }
$('#rPlay').addEventListener('click', () => rs.playing ? pauseReel() : playReel(rs.el >= 60 ? 0 : rs.el));
$('#scenes').addEventListener('click', e => { const b = e.target.closest('[data-sc]'); if (!b) return; rs.i = -1; playReel(+b.dataset.sc * 10); if (innerWidth <= 1100) $('#script').hidden = true; });
$('#rScriptBtn').addEventListener('click', () => { $('#script').hidden = !$('#script').hidden; });
$('#rScriptX').addEventListener('click', () => { $('#script').hidden = true; });
$('.rl').addEventListener('click', e => { const b = e.currentTarget, on = b.classList.toggle('on'); $('#rLikes').textContent = on ? '8.413' : '8.412'; });
$('.rs').addEventListener('click', e => { const on = e.currentTarget.classList.toggle('on'); toast(on ? 'Reel salvo.' : 'Removido dos salvos.'); });

/* ---------- Mensagens e Sobre ---------- */
const boxOv = $('#boxOv'), box = $('#box');
const REFS = [
  'TELLES, Lygia Fagundes. <i>Antes do baile verde</i>. São Paulo: Companhia das Letras, 2009. (Edição em que o conto aparece, segundo Zaratin, 2016.)',
  'TELLES, Lygia Fagundes. <i>Venha ver o pôr do sol e outros contos</i>. São Paulo: Ática, 1988 (e reedições escolares).',
  'ZARATIN, Daniele A. P. “Venha ver o pôr do sol”, de Lygia Fagundes Telles, e o espaço ficcional. <i>Verbum</i>, PUC-SP, n. 10, p. 73-87, fev. 2016. <a href="https://revistas.pucsp.br/index.php/verbum/article/download/28413/20333/77040">revistas.pucsp.br</a>',
  'PELINSER, André T. Uma arquetipologia da morte em “Venha ver o pôr-do-sol”. <i>Criação &amp; Crítica</i>, USP. <a href="https://journals.usp.br/criacaoecritica/article/download/58574/68016/86514">journals.usp.br</a>',
  'A petrificação do amor em “Venha ver o pôr do sol”. <i>Interdisciplinar</i>, UFS, ed. especial 90 anos de Lygia. <a href="https://periodicos.ufs.br/interdisciplinar/article/download/1493/1316/3935">periodicos.ufs.br</a>',
  'MORAES, Paulo E. B.; SOUZA, Maria A. S. A escrita do feminino: assédio e feminicídio no conto Venha ver o pôr-do-sol. <i>Criação &amp; Crítica</i>, USP. <a href="https://revistas.usp.br/criacaoecritica/article/download/170988/171619/488480">revistas.usp.br</a>',
  'TRAVIA, Nathalia R. Representação e violência em “Venha ver o pôr do sol” e “Rapunzel”. <i>Fernão</i>, UFES. <a href="https://periodicos.ufes.br/fernao/article/download/28411/20222/83490">periodicos.ufes.br</a>',
  'MARCELLO, Carolina. Conto Venha ver o pôr do sol: resumo e análise. <i>Cultura Genial</i>. <a href="https://www.culturagenial.com/conto-venha-ver-o-por-do-sol-de-lygia-fagundes-telles/">culturagenial.com</a>',
  'Lygia Fagundes Telles teria 103 anos, e não 98. <i>Forbes Brasil</i>, abr. 2022. <a href="https://forbes.com.br/forbes-mulher/2022/04/lygia-fagundes-telles-teria-103-anos-e-nao-98/">forbes.com.br</a>',
  'Morre a escritora Lygia Fagundes Telles. <i>IstoÉ</i>, abr. 2022. <a href="https://istoe.com.br/morre-a-escritora-lygia-fagundes-telles-aos-98-anos">istoe.com.br</a>',
  'Lygia Fagundes Telles. <i>Infopédia</i>, Porto Editora. <a href="https://www.infopedia.pt/$lygia-fagundes-telles">infopedia.pt</a>',
  'Lygia Fagundes Telles. <i>Wikipedia</i> (inglês), consultada para datas de obras e prêmios. <a href="https://en.wikipedia.org/wiki/Lygia_Fagundes_Telles">en.wikipedia.org</a>',
  'Clarice Lispector entrevista Lygia Fagundes Telles. <i>Outras Palavras</i>. <a href="https://outraspalavras.net/outrasmidias/lygia-fagundes-telles-entrevistada-por-clarice-lispector/">outraspalavras.net</a>',
  'PUZIOL, Jeinni K. P. Escrever e ser professor: um chá com Lygia Fagundes Telles. <i>Koan</i>, UEM, n. 12, dez. 2024. <a href="https://crc.uem.br/departamento-de-pedagogia-dpd/koan-revista-de-educacao-e-complexidade/edicao-12-dez-2024/arquivos/6-escrever-e-ser-professor-um-cha-com-lygia-fagundes-telles">crc.uem.br</a>',
  'No tempo da delicadeza. <i>Revista Pesquisa FAPESP</i>, 2016. <a href="https://revistapesquisa.fapesp.br/no-tempo-da-delicadeza/">revistapesquisa.fapesp.br</a>'
];
$('#refs').innerHTML = REFS.map(r => `<li>${r}</li>`).join('');
const boxHead = t => `<h2>${t}<button data-close aria-label="Fechar">${I.x}</button></h2>`;
function openAbout() {
  box.innerHTML = `${boxHead('Sobre esta conta')}<div class="bscroll"><div class="abt"><img src="img/lygia-avatar.jpg" alt=""><b>${ME} ${I.badge}</b><span class="mut">Perfil fictício criado para um trabalho escolar de Literatura e Informática. Lygia Fagundes Telles não mantinha esta conta.</span></div>
  <div class="arow"><svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-7 8-7s8 3 8 7"/></svg><div>Conta baseada em<small>Lygia Fagundes Telles, São Paulo, 19/04/1918 – 03/04/2022</small></div></div>
  <div class="arow"><svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg><div>Criada por<small>Grupo 7 · Informática, dezembro de 2026</small></div></div>
  <div class="arow"><svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/></svg><div>Simulações<small>Selo, seguidores, curtidas, comentários, votos e mensagens são fictícios.</small></div></div>
  <h3>Sobre a data de nascimento</h3><p class="nt">Por décadas, a autora e a ABL divulgaram 1923. Em 2022, a certidão de casamento mostrou 19 de abril de 1918 (Forbes Brasil). Por isso fontes antigas dizem que ela morreu aos 98 anos; a idade real era 103.</p>
  <h3>Sobre o trecho citado</h3><p class="nt">A frase de abertura do conto foi transcrita como aparece em Zaratin (2016), que remete à edição da Companhia das Letras e indica a página 135. O artigo cita o ano da edição como 2010 no texto e 2009 nas referências. Conferir no exemplar lido pelo grupo.</p>
  <h3>Imagens</h3><p class="nt">Retrato e capas da Ática foram fornecidos pelo grupo. Cenas de pôr do sol, árvore e cemitério são ilustrações feitas em código.</p>
  <h3>Fontes consultadas</h3><ol>${REFS.map(r => `<li>${r}</li>`).join('')}</ol></div>`;
  openOv(boxOv);
}
const thread = ['Você já subiu a ladeira? Me conte o que achou do final.'], mineDM = [];
function openDM() {
  box.innerHTML = `${boxHead(`${ME} ${I.badge}`)}<div class="bscroll"><div class="chat" id="chat"></div></div><form class="cin" id="dmF"><label for="dmIn" class="sr">Mensagem</label><input id="dmIn" maxlength="300" placeholder="Mensagem..." autocomplete="off"><button type="submit">Enviar</button></form>`;
  drawChat(); openOv(boxOv); setTimeout(() => $('#dmIn').focus(), 30);
}
const drawChat = () => { $('#chat').innerHTML = `<p class="mut" style="text-align:center;font-size:12px">Conversa simulada. Nada é enviado.</p>` + mineDM.reduce((h, m) => h + `<div class="bub${m.me ? ' me' : ''}">${esc(m.t)}</div>`, `<div class="bub">${thread[0]}</div>`); };
box.addEventListener('submit', e => {
  if (e.target.id !== 'dmF') return; e.preventDefault();
  const v = $('#dmIn').value.trim(); if (!v) return; mineDM.push({me:1, t:v}); $('#dmIn').value = ''; drawChat();
  setTimeout(() => { mineDM.push({t:'Obrigada pela leitura! (resposta automática de um perfil fictício)'}); if ($('#chat')) drawChat(); }, 900);
});

/* ---------- Teclado ---------- */
document.addEventListener('keydown', e => {
  const o = [...$$('.ov.open')].pop(); if (!o) return;
  const typing = e.target.matches('input,textarea');
  if (e.key === 'Escape') { closeOv(o); return; }
  if (typing) return;
  if (o === storyOv) { if (e.key === 'ArrowRight') sStep(1); if (e.key === 'ArrowLeft') sStep(-1); if (e.key === ' ') { e.preventDefault(); setPause(!ss.paused); } }
  if (o === postOv) { const car = $('#track'); if (e.key === 'ArrowRight') car ? goSlide(cur + 1) : stepPost(1); if (e.key === 'ArrowLeft') car ? goSlide(cur - 1) : stepPost(-1); }
  if (o === reelOv && e.key === ' ') { e.preventDefault(); $('#rPlay').click(); }
});
}
