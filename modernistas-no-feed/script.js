/* ==========================================================================
   MODERNISTAS NO FEED · Lygia Fagundes Telles · Grupo 7 (Informática)
   script.js · JavaScript puro (sem frameworks)

   COMO EDITAR:
   - Todo o conteúdo (posts, stories, destaques, carrossel, reels, quiz)
     está nos objetos de DADOS logo abaixo. Edite o texto ali.
   - As marcações {F} e {L} nas legendas viram selos "Fato" e "Leitura".
   - O restante do arquivo é a lógica que monta e anima as telas.

   Sumário:
   1. Dados
   2. Utilitários
   3. Tema claro/escuro
   4. Navegação entre seções (roteador)
   5. Perfil (seguir, abas, grade)
   6. Feed e publicações (curtir, salvar, comentar, compartilhar)
   7. Modal de publicação
   8. Destaques
   9. Stories (barra de progresso, pausa, enquete e quiz)
   10. Carrossel
   11. Reels (cenas, legendas, trilha e narração)
   12. Quiz
   13. Mensagens (DM)
   14. Experiência Literária Digital e modo apresentação
   15. Inicialização
   ========================================================================== */

'use strict';

/* ==========================================================================
   1. DADOS
   ========================================================================== */

/** Selos usados nas legendas */
const TAG = {
  F: '<span class="badge badge--fato">Fato</span>',
  L: '<span class="badge badge--leitura">Leitura</span>',
};
/** Troca {F} e {L} pelos selos */
const tagify = (html) => html.replace(/\{F\}/g, TAG.F).replace(/\{L\}/g, TAG.L);

/** Cores dos avatares dos comentários fictícios */
const AV_COLORS = ['#6E1A2B', '#B08D57', '#3A2A2B', '#8C2A3C', '#5A4030', '#4C3B78'];

/* ---------- 6 publicações do feed ---------- */
const POSTS = [
  {
    id: 'quem-foi',
    title: 'Quem foi Lygia Fagundes Telles?',
    img: 'assets/img/post-1.svg',
    alt: 'Ilustração com moldura oval, silhueta estilizada e as datas 1918 e 2022',
    likes: 12403,
    when: 'há 6 dias',
    caption: [
      '{F} Lygia de Azevedo Fagundes nasceu em São Paulo, em <strong>19 de abril de 1918</strong>, e morreu na mesma cidade em <strong>3 de abril de 2022</strong>. Por décadas, o ano divulgado foi 1923; em 2022, documentos civis confirmaram 1918.',
      '{F} Filha de um promotor público, passou a infância em diferentes cidades do interior paulista, acompanhando as nomeações do pai. Formou-se em Direito na Faculdade do Largo São Francisco (USP), em 1946, e trabalhou como procuradora.',
      '{F} Estreou com contos em 1938 e publicou romances como <em>Ciranda de Pedra</em> (1954), <em>Verão no Aquário</em> (1963), <em>As Meninas</em> (1973) e <em>As Horas Nuas</em> (1989). Foi eleita para a Academia Brasileira de Letras em 1985 (cadeira 16), recebeu o Prêmio Camões em 2005 e, em 2016, foi indicada ao Nobel de Literatura pela União Brasileira de Escritores.',
      '{L} Sua importância está em ter feito do conto um lugar de investigação da memória, do medo e das relações humanas. A escrita é precisa e econômica, e quase sempre deixa o leitor diante de um silêncio que ele mesmo precisa preencher.',
    ],
    tags: '#LygiaFagundesTelles #LiteraturaBrasileira #Conto #ABL #PrêmioCamões',
    comments: [
      { u: 'clube.do.conto', t: 'Eu não sabia que ela nasceu em 1918! Mais de cem anos e a escrita continua atual.' },
      { u: 'prof.leituras', t: 'Interessante ela ter sido advogada e escritora ao mesmo tempo. O olhar atento aos detalhes aparece nos contos também.' },
    ],
  },
  {
    id: 'as-formigas',
    title: 'As Formigas',
    img: 'assets/img/post-2.svg',
    alt: 'Ilustração de um velho sobrado à noite, com duas janelas ovais, uma delas quebrada, e uma fila de formigas',
    likes: 9871,
    when: 'há 5 dias',
    caption: [
      '{F} <em>As Formigas</em> é um conto publicado no livro <strong>Seminário dos Ratos</strong> (1977). É narrado em primeira pessoa por uma estudante que, com a prima, aluga um quarto no sótão de um velho sobrado.',
      '{F} A dona do imóvel conta que o inquilino anterior, estudante de medicina, deixou ali um caixote de ossos. A prima, que também estuda medicina, reconhece ossos miúdos de um anão e se anima em estudá-los. Logo começam a surgir formigas, em fila, sempre em direção ao caixote. A cada manhã, os ossos aparecem em outra posição, como se o esqueleto estivesse sendo montado.',
      '{L} O enredo cabe em poucas linhas, mas o conto não é sobre "o que aconteceu". É sobre <strong>como a dúvida cresce</strong>: de uma estranheza na chegada até a decisão de ir embora antes de ver o esqueleto completo. O leitor termina sem resposta, e é exatamente aí que o conto continua.',
    ],
    tags: '#AsFormigas #SeminárioDosRatos #Fantástico #Suspense',
    comments: [
      { u: 'leitora.do.sotao', t: 'O que mais me prendeu foi a construção do suspense: nada acontece de uma vez, cada manhã traz um detalhe novo. Por isso a gente não consegue parar de ler.' },
      { u: 'mateus.le', t: 'A fuga no final diz muito: elas preferem não saber a verdade. Às vezes o medo é exatamente isso.' },
    ],
  },
  {
    id: 'psicologico',
    title: 'O universo psicológico',
    img: 'assets/img/post-3.svg',
    alt: 'Ilustração de um grande olho com uma fila de formigas entrando na pupila',
    likes: 7322,
    when: 'há 4 dias',
    caption: [
      '{L} O suspense de <em>As Formigas</em> não depende de sustos. Ele é construído <strong>dentro da cabeça da narradora</strong>: tudo o que sabemos passa pelo olhar dela, que estranha a casa, sente repulsa pelos ossos e tem o sono atravessado por pesadelos.',
      '{L} A autora trabalha com <strong>gradação</strong>: primeiro a casa estranha, depois o caixote, depois as formigas, depois os ossos fora do lugar. Cada etapa é pequena, mas a soma se torna insuportável.',
      '{L} Há também o jogo entre noite e manhã. À noite, o mistério acontece longe dos olhos; de manhã, as personagens só encontram os resultados. Esse "intervalo cego" obriga o leitor a imaginar o que não foi mostrado.',
      '{F} Estudos acadêmicos costumam ler o conto a partir da teoria do fantástico de Tzvetan Todorov, para quem esse efeito nasce da <strong>hesitação</strong> entre uma explicação natural e uma sobrenatural.',
    ],
    tags: '#SuspensePsicológico #Fantástico #Todorov #Narradora',
    comments: [
      { u: 'psico.literaria', t: 'A prima é a razão e a narradora é o instinto. O conto coloca as duas no mesmo quarto pra ver quem resiste mais.' },
      { u: 'noite.de.leitura', t: 'Fiquei pensando se as formigas fazem mesmo aquilo ou se é o medo da narradora. Essa dúvida é o melhor do conto.' },
    ],
  },
  {
    id: 'personagens',
    title: 'Personagens e conflitos',
    img: 'assets/img/post-4.svg',
    alt: 'Ilustração de duas silhuetas sob uma lâmpada fraca, com um caixote no chão entre elas',
    likes: 6910,
    when: 'há 3 dias',
    caption: [
      '{F} <strong>A narradora</strong>: estudante, sem nome, conta a história em primeira pessoa. <strong>A prima</strong>: estudante de medicina. <strong>A dona do sobrado</strong>: senhora idosa que aluga o quarto e menciona o caixote. <strong>O anão</strong>: existe apenas como um conjunto de ossos.',
      '{L} As protagonistas funcionam como forças opostas. A prima é prática e confia na ciência; a narradora é sensível e percebe o que não se explica. O conto testa as duas atitudes diante do mesmo fenômeno.',
      '{L} Conflitos principais: <strong>razão × inexplicável</strong>; <strong>coragem × medo</strong>; <strong>necessidade × instinto</strong> (o quarto é barato, mas permanecer nele assusta); <strong>vida × morte</strong> (duas jovens dividem o espaço com restos de um corpo).',
      '{L} O anão é o personagem mais presente sem nunca aparecer vivo: é a ausência que organiza toda a narrativa.',
    ],
    tags: '#Personagens #Conflito #AsFormigas #AnáliseLiterária',
    comments: [
      { u: 'ana.vestibulanda', t: 'A prima parece corajosa, mas acho que ela também tem medo, só que se protege atrás da ciência.' },
      { u: 'grupo.estudos.lp', t: 'Concordo com a leitura do anão como "ausência que organiza tudo". Ele é o centro do conto e nunca fala nada.' },
    ],
  },
  {
    id: 'estilo',
    title: 'O estilo literário',
    img: 'assets/img/post-5.svg',
    alt: 'Ilustração de uma caneta-tinteiro cujo traço de tinta se transforma em formigas',
    likes: 5488,
    when: 'há 2 dias',
    caption: [
      '{L} <strong>Linguagem</strong>: simples, próxima da fala, com diálogos rápidos. Nada de palavras difíceis para criar medo: o estranho surge dentro do cotidiano.',
      '{L} <strong>Atmosfera</strong>: detalhes sensoriais (luz fraca, cheiros, ruídos, sono interrompido) constroem um ambiente abafado e decadente.',
      '{L} <strong>Símbolos e imagens</strong>: a casa ganha "rosto" logo na chegada; as formigas sugerem trabalho paciente e coletivo; os ossos, um passado que volta a ganhar forma.',
      '{L} <strong>Fantástico</strong>: o elemento insólito invade a realidade sem explicação final. O conto termina aberto, e a dúvida passa para o leitor.',
      '{F} A crítica costuma destacar, na obra de Lygia, temas como memória, morte, solidão, relações familiares, a passagem do tempo e a experiência feminina.',
    ],
    tags: '#Estilo #Linguagem #Simbolismo #Atmosfera',
    comments: [
      { u: 'caderno.de.estilo', t: 'Linguagem simples, mas cada detalhe tem função. A comparação da casa com um rosto já prepara o leitor para o que vem.' },
      { u: 'joao.contos', t: 'Lembra o realismo mágico latino-americano, mas do jeito dela: urbano, intimista e muito sutil.' },
    ],
  },
  {
    id: 'por-que-ler',
    title: 'Por que ler Lygia?',
    img: 'assets/img/post-6.svg',
    alt: 'Ilustração de um livro aberto iluminado, com uma pequena formiga sobre a página',
    likes: 10118,
    when: 'há 1 dia',
    caption: [
      '{L} Porque ela mostra que <strong>o medo mais forte não precisa de monstros</strong>. Um quarto alugado, um caixote esquecido e uma fila de formigas bastam.',
      '{L} Porque seus contos são curtos e densos: ideais para quem está começando a ler e, ao mesmo tempo, ricos o bastante para muitas releituras.',
      '{F} Porque sua obra foi reconhecida dentro e fora do Brasil: Academia Brasileira de Letras, Prêmio Camões (2005) e indicação ao Nobel (2016).',
      '{L} E porque ajuda a entender a diversidade da prosa brasileira pós-1945. Lygia, Clarice Lispector e Guimarães Rosa são do mesmo período, mas <strong>não escrevem do mesmo jeito</strong>: cada um seguiu um caminho próprio.',
    ],
    tags: '#PorQueLer #LiteraturaBrasileira #ProsaPós45 #LeiaMulheres',
    comments: [
      { u: 'biblioteca.escolar', t: 'Indicação certeira para quem quer começar a ler contos brasileiros! 📚' },
      { u: 'leitora.do.sotao', t: 'Os temas ficam na cabeça: memória, morte, medo e aquilo que a gente prefere não ver. Tudo em poucas páginas.' },
    ],
  },
];

/* ---------- 3 Stories ---------- */
const STORIES = [
  {
    label: 'Conheça Lygia',
    thumb: 'assets/img/post-1.svg',
    frames: [
      { bg: 'st-bg-1', html: `
        <p class="st-kicker">Story 1 · Conheça Lygia</p>
        <h3 class="st-big">Nasceu em São Paulo, em 1918</h3>
        <p class="st-text">Por décadas circulou 1923 como ano de nascimento. Em 2022, documentos civis confirmaram a data: 19 de abril de 1918.</p>
        <span class="st-sticker">📜 Fato histórico</span>` },
      { bg: 'st-bg-2', html: `
        <p class="st-kicker">Formação</p>
        <h3 class="st-big">Advogada e escritora</h3>
        <p class="st-text">Formou-se em Direito no Largo São Francisco (USP), em 1946, e trabalhou como procuradora. O primeiro livro de contos saiu em 1938.</p>
        <span class="st-sticker">⚖️ + ✍️</span>` },
      { bg: 'st-bg-3', html: `
        <p class="st-kicker">Reconhecimento</p>
        <h3 class="st-big">Mestra do conto</h3>
        <p class="st-text">Academia Brasileira de Letras (1985) · Prêmio Camões (2005) · indicada ao Nobel pela União Brasileira de Escritores (2016).</p>
        <div class="poll"><button class="poll__opt" type="button" data-story-go="hl:vida"><span class="lbl">✨ Abrir o destaque VIDA</span></button></div>` },
    ],
  },
  {
    label: 'Você conhece As Formigas?',
    thumb: 'assets/img/post-2.svg',
    frames: [
      { bg: 'st-bg-2', interactive: 'poll', html: `
        <p class="st-kicker">Story 2 · Enquete</p>
        <h3 class="st-big">Você conhece <em>As Formigas</em>?</h3>
        <div class="poll" data-poll>
          <p class="poll__q">Responda para ver o resultado</p>
          <button class="poll__opt" type="button" data-poll-opt="0" data-base="38"><span class="fill"></span><span class="lbl"><span>📖 Já li!</span><b></b></span></button>
          <button class="poll__opt" type="button" data-poll-opt="1" data-base="27"><span class="fill"></span><span class="lbl"><span>👂 Conheço de ouvir falar</span><b></b></span></button>
          <button class="poll__opt" type="button" data-poll-opt="2" data-base="35"><span class="fill"></span><span class="lbl"><span>🐜 Ainda não</span><b></b></span></button>
          <div class="poll__fb" data-poll-fb hidden></div>
          <p class="poll__note">Percentuais fictícios + o seu voto</p>
        </div>` },
      { bg: 'st-bg-1', html: `
        <p class="st-kicker">Onde encontrar</p>
        <h3 class="st-big">Está em <em>Seminário dos Ratos</em></h3>
        <p class="st-text">O conto foi publicado no livro <em>Seminário dos Ratos</em> (1977). A Companhia das Letras lançou em 2009 uma nova edição, revista pela autora.</p>
        <span class="st-sticker">📚 Procure na biblioteca da escola</span>` },
    ],
  },
  {
    label: 'Teste seus conhecimentos',
    thumb: 'assets/img/post-3.svg',
    frames: [
      { bg: 'st-bg-3', interactive: 'quiz', html: `
        <p class="st-kicker">Story 3 · Teste rápido</p>
        <h3 class="st-big" style="font-size:1.9rem">O que as formigas parecem fazer com os ossos do caixote?</h3>
        <div class="poll" data-squiz>
          <button class="poll__opt" type="button" data-sq="0"><span class="lbl">A) Levá-los para fora do sobrado</span></button>
          <button class="poll__opt" type="button" data-sq="1" data-right><span class="lbl">B) Remontar o esqueleto do anão</span></button>
          <button class="poll__opt" type="button" data-sq="2"><span class="lbl">C) Enterrá-los no quintal</span></button>
          <div class="poll__fb" data-sq-fb hidden></div>
        </div>` },
      { bg: 'st-bg-1', html: `
        <p class="st-kicker">Quer mais?</p>
        <h3 class="st-big">Quiz completo: 10 perguntas</h3>
        <p class="st-text">Teste o que você sabe sobre a autora e o conto, com pontuação e explicação de cada resposta.</p>
        <div class="poll"><button class="poll__opt" type="button" data-story-go="route:quiz"><span class="lbl">🧠 Fazer o quiz agora</span></button></div>` },
    ],
  },
];

/* ---------- 3 Destaques ---------- */
const HIGHLIGHTS = {
  vida: {
    title: 'VIDA', icon: 'i-feather',
    tabs: [
      { name: 'Biografia', html: `
        <h3>Biografia</h3>
        <p>${TAG.F} <strong>Lygia Fagundes Telles</strong> (nome de nascimento: Lygia de Azevedo Fagundes) nasceu em São Paulo em 19 de abril de 1918 e morreu na mesma cidade em 3 de abril de 2022. Romancista e contista, é considerada uma das maiores escritoras brasileiras do século XX.</p>
        <div class="callout"><strong>Curiosidade verificada:</strong> durante muitos anos, o ano de nascimento divulgado (inclusive em perfis oficiais) foi 1923. Em 2022, a análise de documentos civis mostrou que a data correta é 1918.</div>
        <p>${TAG.F} Foi membro da Academia Paulista de Letras (1982) e da Academia Brasileira de Letras, eleita em 1985 para a cadeira 16. Recebeu o Prêmio Camões em 2005, o mais importante da língua portuguesa, pelo conjunto da obra.</p>
        <p>${TAG.F} Além de escritora, foi procuradora e presidiu a Cinemateca Brasileira.</p>` },
      { name: 'Infância e formação', html: `
        <h3>Infância e formação</h3>
        <p>${TAG.F} Filha de Durval de Azevedo Fagundes, promotor público, e de Maria do Rosário de Azevedo Fagundes. Por causa das nomeações do pai, a família morou em várias cidades do interior de São Paulo durante a infância da escritora.</p>
        <p>${TAG.L} Reportagens e estudos sobre a autora apontam que as lembranças desse período (casas, empregadas, histórias contadas à noite) foram matéria para a sua ficção.</p>
        <p>${TAG.F} Cursou também Educação Física e formou-se em Direito pela Faculdade do Largo São Francisco (USP), em 1946, num período em que poucas mulheres frequentavam o curso.</p>` },
      { name: 'Trajetória', html: `
        <h3>Trajetória pessoal e literária</h3>
        <ul class="tl">
          <li><b>1918</b> Nasce em São Paulo (19 de abril).</li>
          <li><b>1938</b> Publica o primeiro livro de contos, <em>Porão e Sobrado</em>.</li>
          <li><b>1946</b> Conclui o curso de Direito.</li>
          <li><b>1949</b> <em>O Cacto Vermelho</em> recebe o Prêmio Afonso Arinos, da ABL.</li>
          <li><b>1954</b> Publica o romance <em>Ciranda de Pedra</em>.</li>
          <li><b>1963</b> <em>Verão no Aquário</em>.</li>
          <li><b>1969</b> O conto "Antes do Baile Verde" ganha, na França, o Grande Prêmio Internacional Feminino para Estrangeiros.</li>
          <li><b>1973</b> <em>As Meninas</em> (Prêmio Jabuti e Prêmio Coelho Neto, da ABL).</li>
          <li><b>1977</b> <em>Seminário dos Ratos</em>, livro que reúne <strong>As Formigas</strong>.</li>
          <li><b>1985</b> Eleita para a Academia Brasileira de Letras (cadeira 16).</li>
          <li><b>2000</b> <em>Invenção e Memória</em> (Prêmio Jabuti).</li>
          <li><b>2005</b> Recebe o Prêmio Camões.</li>
          <li><b>2016</b> É indicada ao Nobel de Literatura pela União Brasileira de Escritores.</li>
          <li><b>2022</b> Morre em São Paulo (3 de abril).</li>
        </ul>
        <p>${TAG.F} Na vida pessoal, foi casada com o jurista Goffredo da Silva Telles Júnior, com quem teve o filho Goffredo Telles Neto, cineasta. Mais tarde, viveu com o crítico de cinema Paulo Emílio Sales Gomes.</p>` },
    ],
  },
  obras: {
    title: 'OBRAS', icon: 'i-book',
    tabs: [
      { name: 'Principais obras', html: `
        <h3>Principais obras</h3>
        <p class="hint">Seleção das obras mais estudadas (não é a lista completa).</p>
        <div class="works">
          <div class="work work--star"><strong>As Formigas</strong><span>Conto · em <em>Seminário dos Ratos</em> (1977) · tema deste perfil</span></div>
          <div class="work"><strong>Ciranda de Pedra</strong><span>Romance · 1954</span></div>
          <div class="work"><strong>Verão no Aquário</strong><span>Romance · 1963</span></div>
          <div class="work"><strong>Antes do Baile Verde</strong><span>Contos · 1970</span></div>
          <div class="work"><strong>As Meninas</strong><span>Romance · 1973</span></div>
          <div class="work"><strong>Seminário dos Ratos</strong><span>Contos · 1977</span></div>
          <div class="work"><strong>A Disciplina do Amor</strong><span>Fragmentos · 1980</span></div>
          <div class="work"><strong>As Horas Nuas</strong><span>Romance · 1989</span></div>
          <div class="work"><strong>A Estrutura da Bolha de Sabão</strong><span>Contos · 1991</span></div>
          <div class="work"><strong>A Noite Escura e Mais Eu</strong><span>Contos · 1995</span></div>
          <div class="work"><strong>Invenção e Memória</strong><span>Contos · 2000</span></div>
          <div class="work"><strong>Conspiração de Nuvens</strong><span>2007</span></div>
        </div>` },
      { name: 'Destaque: As Formigas', html: `
        <h3>Destaque especial: <em>As Formigas</em></h3>
        <p>${TAG.F} Conto publicado em <em>Seminário dos Ratos</em> (1977), livro premiado pelo PEN Clube do Brasil. Narrado em primeira pessoa por uma estudante que divide com a prima um quarto no sótão de um velho sobrado.</p>
        <p>${TAG.L} É um dos contos mais lidos da autora nas escolas porque reúne, em poucas páginas, as marcas do seu estilo: o cotidiano que se torna estranho, a atmosfera opressiva, os símbolos abertos e o final sem explicação.</p>
        <div class="callout">Quer a análise completa? Veja o <strong>carrossel</strong> com 12 slides.</div>
        <button class="btn btn--primary" type="button" data-hl-go="carrossel"><svg class="ico"><use href="#i-layers"/></svg> Abrir o carrossel de análise</button>` },
      { name: 'Seminário dos Ratos', html: `
        <h3>O livro: <em>Seminário dos Ratos</em> (1977)</h3>
        <p>${TAG.F} Reúne contos lançados durante a ditadura militar. A Companhia das Letras publicou em 2009 uma nova edição, revista pela autora, com posfácio de José Castello.</p>
        <p>${TAG.L} O conto que dá título ao livro, em que ratos tomam conta de um encontro de autoridades, é frequentemente lido como alegoria política. Em vários contos do volume, algo pequeno e organizado (ratos, formigas) desmonta uma ordem que parecia segura.</p>` },
    ],
  },
  estilo: {
    title: 'ESTILO', icon: 'i-eye',
    tabs: [
      { name: 'Características', html: `
        <h3>Características literárias</h3>
        <ul>
          <li><strong>Narrativa intimista:</strong> o foco está no que as personagens sentem, lembram e temem.</li>
          <li><strong>Linguagem clara e precisa:</strong> frases diretas, diálogos naturais, vocabulário do dia a dia.</li>
          <li><strong>Atmosfera:</strong> luz, cheiros e objetos ajudam a criar tensão.</li>
          <li><strong>Finais abertos:</strong> o conto termina, mas a pergunta continua com o leitor.</li>
          <li><strong>O insólito no cotidiano:</strong> o estranho aparece sem aviso, em situações comuns.</li>
        </ul>` },
      { name: 'Temas recorrentes', html: `
        <h3>Temas recorrentes</h3>
        <div class="works">
          <div class="work"><strong>Memória</strong><span>o passado que retorna</span></div>
          <div class="work"><strong>Morte</strong><span>presença constante e silenciosa</span></div>
          <div class="work"><strong>Solidão</strong><span>personagens isoladas em si mesmas</span></div>
          <div class="work"><strong>Família</strong><span>laços, culpas e segredos</span></div>
          <div class="work"><strong>Tempo</strong><span>decadência, envelhecimento</span></div>
          <div class="work"><strong>Condição feminina</strong><span>mulheres e suas escolhas</span></div>
        </div>` },
      { name: 'Suspense e mistério', html: `
        <h3>Suspense, psicológico e mistério</h3>
        <p>${TAG.L} Em <em>As Formigas</em>, o suspense nasce da <strong>gradação</strong> (cada noite acrescenta algo) e da <strong>elipse</strong> (o essencial acontece fora da vista). O psicológico está no ponto de vista: a narradora interpreta tudo com medo, e o leitor não tem outra fonte.</p>
        <p>${TAG.F} Estudos sobre o conto usam a teoria do fantástico de Tzvetan Todorov: o efeito surge quando o leitor <strong>hesita</strong> entre uma explicação natural e uma sobrenatural.</p>` },
      { name: 'Simbolismo', html: `
        <h3>Simbolismo</h3>
        <p>${TAG.L} Os símbolos de Lygia são abertos, não têm um só significado. Em <em>As Formigas</em>:</p>
        <ul>
          <li><strong>Formigas:</strong> paciência, trabalho coletivo, o tempo que age devagar.</li>
          <li><strong>Ossos:</strong> morte e passado que voltam a ganhar forma.</li>
          <li><strong>Sobrado com "olhos":</strong> a casa como um corpo que vigia.</li>
          <li><strong>Caixote:</strong> aquilo que se guarda e se prefere não abrir.</li>
        </ul>` },
      { name: 'Pós-1945', html: `
        <h3>Lygia e a prosa pós-1945</h3>
        <p>${TAG.F} Manuais escolares costumam situar Lygia na prosa brasileira posterior a 1945, também chamada de contemporânea.</p>
        <p>${TAG.L} Essa classificação agrupa autores <strong>muito diferentes</strong>: Guimarães Rosa reinventou a linguagem regional, Clarice Lispector explorou o fluxo de consciência e Lygia construiu narrativas de atmosfera e memória. O que os aproxima é o interesse pelo interior humano, não um estilo comum.</p>` },
    ],
  },
};

/* ---------- Carrossel: 12 slides ---------- */
const CITATION = '“Quando minha prima e eu descemos do táxi já era quase noite.”';
const SLIDES = [
  { cls: 'slide--cover', html: `<img src="assets/img/carrossel-capa.svg" alt="Capa do carrossel: análise literária de As Formigas">` },
  { cls: '', html: `
    <p class="slide__n">01 · Introdução à obra</p>
    <h3>Um conto curto, um medo enorme</h3>
    <p>${TAG.F} <em>As Formigas</em> é um conto de Lygia Fagundes Telles publicado pela primeira vez no livro <em>Seminário dos Ratos</em> (1977).</p>
    <p>${TAG.L} A autora transforma uma situação comum (duas estudantes procurando um lugar barato para morar) em uma experiência de inquietação. O conto não quer só assustar: quer fazer o leitor duvidar do que é real.</p>
    <div class="pill-row"><span class="pill">Conto</span><span class="pill">Fantástico</span><span class="pill">Suspense psicológico</span><span class="pill">1ª pessoa</span></div>` },
  { cls: 'slide--light', html: `
    <p class="slide__n">02 · Contexto literário</p>
    <h3>Depois de 1945: muitos caminhos</h3>
    <p>${TAG.F} Lygia publica desde 1938, mas sua obra madura se desenvolve a partir dos anos 1950, no período que os manuais chamam de prosa pós-1945 ou contemporânea.</p>
    <p>${TAG.L} Esse período não tem um estilo único. Guimarães Rosa, Clarice Lispector e Lygia seguiram caminhos bem diferentes. O que os aproxima é o interesse pelo interior das personagens.</p>
    <p>${TAG.F} <em>Seminário dos Ratos</em> sai em 1977, durante a ditadura militar. ${TAG.L} O conto-título costuma ser lido como alegoria política; em <em>As Formigas</em>, o estranho também ameaça uma ordem que parecia segura.</p>` },
  { cls: 'slide--wine', html: `
    <p class="slide__n">03 · Síntese da narrativa</p>
    <h3>Noite após noite</h3>
    <ul>
      <li>Duas primas estudantes, sem dinheiro, alugam um quarto no sótão de um velho sobrado.</li>
      <li>A dona do imóvel conta que o inquilino anterior, estudante de medicina, deixou ali um caixote de ossos.</li>
      <li>A prima, também estudante de medicina, reconhece ossos miúdos de um anão e se anima em estudá-los.</li>
      <li>Formigas começam a aparecer à noite, em fila, sempre em direção ao caixote.</li>
      <li>A cada manhã, os ossos estão em outra posição: o esqueleto parece estar sendo montado.</li>
      <li>Entre pesadelos e explicações que não se sustentam, as primas decidem deixar o sobrado antes que o esqueleto se complete.</li>
    </ul>
    <p>${TAG.L} Contar o enredo é fácil. Os próximos slides mostram o que ele significa.</p>` },
  { cls: '', html: `
    <p class="slide__n">04 · Narrador e personagens</p>
    <h3>Quem vê, quem explica, quem falta</h3>
    <div class="two-col">
      <div class="mini"><strong>A narradora</strong><p>1ª pessoa, sem nome. Sensível, registra sensações e sonhos. Só sabe o que vê, e o leitor fica preso ao olhar dela.</p></div>
      <div class="mini"><strong>A prima</strong><p>Estudante de medicina, prática e racional. Tenta explicar tudo pela ciência, até que os fatos escapam.</p></div>
      <div class="mini"><strong>A dona do sobrado</strong><p>Senhora idosa e excêntrica. É ela quem menciona o caixote e abre a porta para o mistério.</p></div>
      <div class="mini"><strong>O anão</strong><p>Personagem ausente: existe apenas como ossos, mas é a presença mais forte do conto.</p></div>
    </div>
    <p>${TAG.L} Como tudo passa pelo olhar assustado da narradora, nunca temos uma confirmação "neutra" dos fatos.</p>` },
  { cls: 'slide--light', html: `
    <p class="slide__n">05 · Espaço e ambiente</p>
    <h3>A casa que observa</h3>
    <blockquote class="quote">${CITATION}</blockquote>
    <p class="ref">(TELLES, 2009). Logo depois, a narradora compara as janelas ovais do sobrado a dois olhos tristes, um deles quebrado por uma pedrada.</p>
    <ul>
      <li><strong>Sobrado velho:</strong> decadência, passado, abandono.</li>
      <li><strong>Sótão:</strong> isolamento, espaço apertado, ninguém por perto.</li>
      <li><strong>Noite e luz fraca:</strong> a razão "enxerga" pouco.</li>
      <li><strong>Noite × manhã:</strong> mistério de um lado, descoberta do outro.</li>
    </ul>` },
  { cls: 'slide--wine', html: `
    <p class="slide__n">06 · Conflitos principais</p>
    <h3>Forças em choque</h3>
    <div class="two-col">
      <div class="mini"><strong>Razão × inexplicável</strong><p>A ciência da prima não dá conta do que acontece.</p></div>
      <div class="mini"><strong>Coragem × medo</strong><p>Ficar para entender ou fugir para se proteger?</p></div>
      <div class="mini"><strong>Necessidade × instinto</strong><p>O quarto é barato; permanecer nele assusta.</p></div>
      <div class="mini"><strong>Vida × morte</strong><p>Duas jovens dividem o quarto com restos de um corpo.</p></div>
    </div>
    <p>${TAG.L} O conflito central não é contra um monstro, mas contra a <strong>dúvida</strong>.</p>` },
  { cls: '', html: `
    <p class="slide__n">07 · Suspense e mistério</p>
    <h3>A arte de não explicar</h3>
    <ul>
      <li><strong>Gradação:</strong> cada noite traz um detalhe novo.</li>
      <li><strong>Repetição:</strong> a fila, o caixote, a manhã. O padrão cria expectativa.</li>
      <li><strong>Elipse:</strong> o essencial acontece enquanto as personagens dormem, fora da vista.</li>
      <li><strong>Hesitação:</strong> ${TAG.F} para Tzvetan Todorov, o fantástico nasce quando o leitor hesita entre explicação natural e sobrenatural. ${TAG.L} O conto sustenta essa dúvida até o fim.</li>
      <li><strong>Final aberto:</strong> a fuga encerra a história, não o mistério.</li>
    </ul>` },
  { cls: 'slide--light', html: `
    <p class="slide__n">08 · Simbolismos e imagens</p>
    <h3>O que as imagens dizem</h3>
    <div class="two-col">
      <div class="mini"><strong>🐜 Formigas</strong><p>Trabalho coletivo, persistência, o tempo que age sem pressa. Pequenas, mas capazes de algo enorme.</p></div>
      <div class="mini"><strong>🦴 Ossos</strong><p>O passado e a morte que se recompõem: o esquecido volta a ter forma.</p></div>
      <div class="mini"><strong>🏚️ Sobrado com "olhos"</strong><p>A casa como um corpo vivo; a sensação de ser vigiada.</p></div>
      <div class="mini"><strong>📦 Caixote</strong><p>Aquilo que guardamos e preferimos não abrir.</p></div>
    </div>
    <p>${TAG.L} Símbolos são leituras possíveis, não respostas fechadas.</p>` },
  { cls: '', html: `
    <p class="slide__n">09 · Características da linguagem</p>
    <h3>Como Lygia escreve</h3>
    <ul>
      <li>Linguagem simples, próxima da fala.</li>
      <li>Diálogos rápidos entre as primas, que revelam as diferenças entre elas.</li>
      <li>Detalhes sensoriais (luz, cheiros, sons) que constroem a atmosfera.</li>
      <li>Comparações e personificações: a casa ganha rosto.</li>
      <li>Ironia e humor leve convivendo com o medo.</li>
      <li>O estranho surge dentro do cotidiano, sem anúncio.</li>
    </ul>` },
  { cls: 'slide--wine', html: `
    <p class="slide__n">10 · Interpretação crítica</p>
    <h3>Para além do susto</h3>
    <p>${TAG.L} <strong>Os limites da razão.</strong> A prima representa o saber científico; diante das formigas, esse saber não basta. Estudos acadêmicos sobre o conto discutem justamente essa insuficiência da visão científica.</p>
    <p>${TAG.L} <strong>O passado que volta.</strong> Os ossos esquecidos não ficam parados: reorganizam-se. Fugir é a única saída que as personagens encontram.</p>
    <p>${TAG.L} <strong>Hipótese contextual.</strong> Publicado em 1977, o livro traz forças pequenas e organizadas que ameaçam uma ordem aparente; há leitores que relacionam isso ao clima da época. É uma hipótese de leitura, não uma declaração da autora.</p>
    <p><strong>Conclusão do grupo:</strong> o medo em <em>As Formigas</em> não está no que aparece, mas no que nunca se explica.</p>` },
  { cls: 'slide--light', html: `
    <p class="slide__n">11 · Trecho e referência</p>
    <h3>Trecho da obra</h3>
    <blockquote class="quote">${CITATION}</blockquote>
    <p class="ref">TELLES, Lygia Fagundes. As Formigas. In: <em>Seminário dos Ratos</em>: contos. Nova edição revista pela autora. São Paulo: Companhia das Letras, 2009. p. <span class="fill-me">[preencher]</span>.</p>
    <div class="mini"><strong>Nota do grupo</strong><p>Primeira frase do conto, conferida no trecho divulgado pela editora. Se o grupo consultou outra edição, atualizem editora, ano e página.</p></div>
    <p class="ref" style="margin-top:10px">Espaço para um segundo trecho: <span class="fill-me">[copiar do livro, entre aspas, com a página]</span></p>` },
];

/* ---------- Reels: 8 blocos (60 s) ---------- */
const REEL = [
  { t0: 0, t1: 7.5, img: null, tr: 'flicker', ants: true,
    caps: ['Duas primas.', 'Um sobrado velho. Um quarto no sótão.'],
    cena: 'Tela escura. Uma fila de formigas atravessa da esquerda para a direita.',
    trans: 'Abertura com luz tremulando, como lâmpada fraca.' },
  { t0: 7.5, t1: 15, img: 'assets/img/post-2.svg', tr: 'zoom',
    caps: ['Logo na chegada, a casa parece observar as duas:', 'janelas ovais como olhos, uma delas quebrada.'],
    cena: 'Fachada do sobrado à noite; câmera se aproxima devagar das janelas.',
    trans: 'Zoom de aproximação.' },
  { t0: 15, t1: 22.5, img: 'assets/img/carrossel-capa.svg', tr: 'blur',
    caps: ['No quarto, uma herança estranha:', 'um caixote com ossos miúdos, esquecido pelo antigo inquilino.'],
    cena: 'Close no caixote de madeira com ossos estilizados.',
    trans: 'Desfoque que vira foco.' },
  { t0: 22.5, t1: 30, img: 'assets/img/post-4.svg', tr: 'slide',
    caps: ['A prima estuda medicina e vê ali um objeto de estudo.', 'A narradora só sente repulsa e medo.'],
    cena: 'Duas silhuetas sob a lâmpada; o caixote entre elas.',
    trans: 'Deslize lateral.' },
  { t0: 30, t1: 37.5, img: 'assets/img/post-3.svg', tr: 'flicker', ants: true,
    caps: ['À noite, as formigas chegam.', 'Em fila. Sempre na direção do caixote.'],
    cena: 'Olho aberto; formigas marchando pela tela.',
    trans: 'Piscar de luz.' },
  { t0: 37.5, t1: 45, img: 'assets/img/post-5.svg', tr: 'zoom',
    caps: ['De manhã, os ossos não estão onde estavam.', 'É como se o esqueleto estivesse sendo montado.'],
    cena: 'Traço de tinta que vira formigas: o "trabalho" noturno.',
    trans: 'Zoom lento.' },
  { t0: 45, t1: 52.5, img: null, tr: 'blur', title: ['Sonho? Ciência? Sobrenatural?', 'o conto não responde'],
    caps: ['Sonho? Ciência? Sobrenatural?', 'O conto não responde. E é aí que mora o medo.'],
    cena: 'Tela preta com a pergunta em destaque. 1 segundo de silêncio.',
    trans: 'Fade para o preto.' },
  { t0: 52.5, t1: 60, img: 'assets/img/post-6.svg', tr: 'blur', title: ['As Formigas', 'Lygia Fagundes Telles · 1977'],
    caps: ['As Formigas, de Lygia Fagundes Telles.', 'Em Seminário dos Ratos. Leia, se tiver coragem.'],
    cena: 'Livro aberto iluminado; título e chamada para leitura.',
    trans: 'Desfoque suave e encerramento.' },
];
const REEL_DURATION = 60;

/* ---------- Quiz: 10 perguntas ---------- */
const QUIZ = [
  { q: 'Em qual livro o conto "As Formigas" foi publicado?', o: ['As Meninas', 'Seminário dos Ratos', 'Ciranda de Pedra', 'Antes do Baile Verde'], a: 1,
    e: 'O conto faz parte de Seminário dos Ratos, publicado em 1977.' },
  { q: 'Como é o narrador do conto?', o: ['Narrador onisciente, em 3ª pessoa', 'A prima, estudante de medicina', 'Narradora-personagem, em 1ª pessoa', 'A dona do sobrado'], a: 2,
    e: 'Uma das estudantes narra em 1ª pessoa. Por isso o leitor só sabe o que ela vê e sente.' },
  { q: 'O que a prima da narradora estuda?', o: ['Direito', 'Medicina', 'Letras', 'Biologia'], a: 1,
    e: 'Ela estuda medicina, o que explica seu interesse científico pelos ossos.' },
  { q: 'O que o inquilino anterior deixou no quarto?', o: ['Um diário secreto', 'Um caixote com ossos', 'Um formigueiro', 'Uma carta de despedida'], a: 1,
    e: 'Um caixote com ossos miúdos, de um anão, esquecido pelo antigo morador, também estudante de medicina.' },
  { q: 'O que parece acontecer com os ossos a cada manhã?', o: ['Desaparecem um por um', 'Ficam mais escuros', 'Mudam de posição, como se o esqueleto se montasse', 'Viram pó'], a: 2,
    e: 'A mudança de posição sugere que as formigas estão montando o esqueleto. É o motor do suspense.' },
  { q: 'A hesitação entre uma explicação natural e uma sobrenatural caracteriza, segundo Todorov, o…', o: ['Realismo', 'Parnasianismo', 'Fantástico', 'Romantismo'], a: 2,
    e: 'Para Tzvetan Todorov, o fantástico existe enquanto o leitor hesita entre as duas explicações.' },
  { q: 'Qual imagem reforça a sensação de que a casa "vigia" as personagens?', o: ['Janelas ovais comparadas a olhos', 'Um relógio parado', 'Um espelho quebrado', 'Uma escada sem fim'], a: 0,
    e: 'Logo na chegada, a narradora compara as janelas ovais do sobrado a olhos, um deles quebrado.' },
  { q: 'Que prêmio Lygia Fagundes Telles recebeu em 2005?', o: ['Prêmio Nobel', 'Prêmio Camões', 'Prêmio Pulitzer', 'Prêmio Machado de Assis'], a: 1,
    e: 'Ela recebeu o Prêmio Camões em 2005. Em 2016, foi indicada ao Nobel, mas não o recebeu.' },
  { q: 'Qual é o ano de nascimento confirmado da autora?', o: ['1918', '1923', '1930', '1945'], a: 0,
    e: 'Por muito tempo circulou 1923, mas documentos confirmaram 19 de abril de 1918.' },
  { q: 'Qual afirmação sobre a prosa brasileira pós-1945 é mais adequada?', o: ['Todos os autores tinham o mesmo estilo', 'Reúne autores com estilos variados, como Lygia, Clarice e Guimarães Rosa', 'Era só poesia regionalista', 'Proibia temas psicológicos'], a: 1,
    e: 'O período é diverso. Cada autor seguiu um caminho próprio, com interesse comum pelo interior humano.' },
];

/* ---------- Funcionalidades (seção Experiência Digital) ---------- */
const FEATURES = [
  { t: 'Navegação entre seções', d: 'Menu lateral, barra inferior e rotas por hash (#feed, #quiz…).', act: 'demo-nav' },
  { t: 'Carrossel funcional', d: 'Setas, pontos, teclado e gesto de deslizar.', act: 'demo-carousel' },
  { t: 'Stories com navegação', d: 'Toque à esquerda/direita, segure para pausar.', act: 'demo-stories' },
  { t: 'Quiz com pontuação', d: 'Feedback automático e revisão no final.', act: 'demo-quiz' },
  { t: 'Animações CSS', d: 'Keyframes na abertura, curtidas e transições.', act: 'demo-anim' },
  { t: 'Modal de publicação', d: 'Post ampliado com comentários e navegação.', act: 'demo-modal' },
  { t: 'Botões funcionais', d: 'Seguir, curtir, salvar, comentar, compartilhar.', act: 'demo-buttons' },
  { t: 'Layout responsivo', d: 'Grid e media queries para PC, tablet e celular.', act: 'demo-responsive' },
  { t: 'Modo escuro e claro', d: 'Variáveis CSS e preferência salva.', act: 'demo-theme' },
  { t: 'Efeitos de hover', d: 'Grade, botões e cartões reagem ao mouse.', act: 'demo-hover' },
  { t: 'Barra de progresso', d: 'Stories avançam sozinhos com requestAnimationFrame.', act: 'demo-progress' },
  { t: 'Transições suaves', d: 'Entrada e saída animadas entre as seções.', act: 'demo-transitions' },
];

/* ---------- Roteiro de apresentação (≈ 15 min) ---------- */
const PLAN = [
  { t: '0:00–2:00', title: 'Abertura e perfil', d: 'Conceito do site, bio, botões Seguir e Mensagem.', route: 'perfil' },
  { t: '2:00–3:30', title: 'Destaques VIDA, OBRAS e ESTILO', d: 'Biografia verificada e linha do tempo.', route: 'perfil' },
  { t: '3:30–5:00', title: 'Stories interativos', d: 'Enquete e pergunta com a turma.', route: 'perfil' },
  { t: '5:00–8:00', title: 'Feed: 6 publicações', d: 'Abrir 2 ou 3 posts no modal; ler comentários.', route: 'feed' },
  { t: '8:00–11:00', title: 'Carrossel de análise', d: 'Narrador, espaço, símbolos e interpretação crítica.', route: 'carrossel' },
  { t: '11:00–12:00', title: 'Reels', d: 'Reproduzir os 60 s com trilha e legenda.', route: 'reels' },
  { t: '12:00–13:30', title: 'Quiz com a turma', d: 'Responder 3 ou 4 perguntas em voz alta.', route: 'quiz' },
  { t: '13:30–15:00', title: 'Experiência Literária Digital', d: 'Mostrar as funcionalidades e as fontes.', route: 'experiencia' },
];

/* ---------- Respostas automáticas da DM (escritas pelo grupo) ---------- */
const DM_REPLIES = [
  { k: ['quem foi', 'lygia', 'autora', 'biografia'], r: 'Lygia Fagundes Telles (1918–2022) foi uma escritora paulista, contista e romancista, membro da Academia Brasileira de Letras e vencedora do Prêmio Camões (2005). Veja o destaque VIDA para a linha do tempo completa.' },
  { k: ['formiga', 'conto', 'história', 'enredo'], r: 'As Formigas é um conto de Seminário dos Ratos (1977). Duas primas alugam um quarto num sobrado velho onde há um caixote de ossos… e as formigas começam a aparecer. O carrossel tem a análise completa.' },
  { k: ['onde', 'livro', 'edição', 'comprar', 'ler'], r: 'Procure Seminário dos Ratos na biblioteca da escola. A Companhia das Letras publicou em 2009 uma edição revista pela autora.' },
  { k: ['spoiler', 'final', 'termina', 'fim'], r: 'Sem spoiler completo: o final é aberto. O conto termina, mas a dúvida continua com o leitor. 🐜' },
  { k: ['site', 'grupo', 'fez', 'quem fez', 'código', 'tecnologia'], r: 'Este site foi feito pelo Grupo 7 do curso de Informática, com HTML5, CSS3 e JavaScript puro. A seção Experiência Digital explica tudo.' },
  { k: ['oi', 'olá', 'ola', 'bom dia', 'boa tarde', 'boa noite'], r: 'Olá! Escolha um dos assuntos abaixo ou escreva sua dúvida sobre a autora ou o conto.' },
];
const DM_CHIPS = ['Quem foi Lygia?', 'O que é As Formigas?', 'Onde encontro o livro?', 'Tem spoiler do final?', 'Quem fez o site?'];

/* ==========================================================================
   2. UTILITÁRIOS
   ========================================================================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
const fmt = (n) => n.toLocaleString('pt-BR');
const icon = (id, cls = 'ico') => `<svg class="${cls}"><use href="#${id}"/></svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const avatarColor = (name) => AV_COLORS[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % AV_COLORS.length];

/** Armazenamento local seguro (pode falhar em alguns navegadores/arquivos locais) */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* sem armazenamento: segue normal */ } },
};

/** Notificação curta no rodapé */
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('is-on'), 2800);
}

/** Destaca rapidamente um elemento (usado nas demonstrações) */
function flash(elm) {
  if (!elm) return;
  elm.classList.remove('flash');
  void elm.offsetWidth; // reinicia a animação
  elm.classList.add('flash');
}

/** Estado geral da aplicação */
const state = {
  liked: new Set(store.get('mnf-liked', [])),
  saved: new Set(store.get('mnf-saved', [])),
  following: store.get('mnf-following', false),
  extra: {},            // comentários escritos pelo visitante (por post)
  likedComments: new Set(),
  reelLiked: false,
};

/* ==========================================================================
   3. TEMA CLARO/ESCURO
   ========================================================================== */
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  $('#themeBtn').setAttribute('aria-pressed', String(theme === 'dark'));
  $('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#121010' : '#6E1A2B');
}
function initTheme() {
  const saved = store.get('mnf-theme', null);
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
  $('#themeBtn').addEventListener('click', toggleTheme);
}
function toggleTheme() {
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  store.set('mnf-theme', next);
  toast(next === 'dark' ? '🌙 Modo escuro: leia como no sótão.' : '☀️ Modo claro ativado.');
}

/* ==========================================================================
   4. NAVEGAÇÃO ENTRE SEÇÕES
   ========================================================================== */
const ROUTES = ['perfil', 'feed', 'carrossel', 'reels', 'quiz', 'experiencia'];
let currentRoute = null;
let routeToken = 0;

function go(route) {
  if (!ROUTES.includes(route)) route = 'perfil';
  if (location.hash !== '#' + route) {
    history.pushState(null, '', '#' + route);
  }
  showRoute(route);
}

function showRoute(route) {
  if (route === currentRoute) return;
  const token = ++routeToken;
  const prev = currentRoute ? $('#' + currentRoute) : null;
  const next = $('#' + route);
  if (currentRoute === 'reels') Reel.pause();
  currentRoute = route;

  // Menus: marca o item ativo
  $$('.nav-link').forEach((a) => a.classList.toggle('is-active', a.dataset.route === route));
  $$('.nav-link').forEach((a) => a.dataset.route === route ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));

  const enter = () => {
    if (token !== routeToken) return;
    $$('.view').forEach((v) => v.classList.remove('is-active', 'is-leaving'));
    next.classList.add('is-active');
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.title = `${next.dataset.title} · Modernistas no Feed`;
    Present.update();
  };
  if (prev && prev !== next) {
    prev.classList.add('is-leaving');
    setTimeout(enter, 200);
  } else {
    enter();
  }
}

function initRouter() {
  const fromHash = () => {
    const h = location.hash.replace('#', '');
    if (h.startsWith('post-')) {
      const idx = POSTS.findIndex((p) => p.id === h.slice(5));
      showRoute('feed');
      if (idx >= 0) setTimeout(() => PostModal.open(idx), 350);
      return;
    }
    showRoute(ROUTES.includes(h) ? h : 'perfil');
  };
  window.addEventListener('hashchange', fromHash);
  window.addEventListener('popstate', fromHash);
  fromHash();
}

/* ==========================================================================
   5. PERFIL
   ========================================================================== */
const BASE_FOLLOWERS = 1918000; // número fictício (homenagem ao ano de nascimento)

function renderFollow() {
  const btn = $('#followBtn');
  btn.classList.toggle('btn--primary', !state.following);
  btn.classList.toggle('is-following', state.following);
  btn.setAttribute('aria-pressed', String(state.following));
  btn.querySelector('span').textContent = state.following ? 'Seguindo' : 'Seguir';
  $('#statFollowers').textContent = fmt(BASE_FOLLOWERS + (state.following ? 1 : 0));
}
function toggleFollow() {
  state.following = !state.following;
  store.set('mnf-following', state.following);
  renderFollow();
  flash($('#statFollowers').parentElement);
  toast(state.following ? '✅ Agora você segue @lygiafagundes.telles' : 'Você deixou de seguir o perfil.');
}

/** Cria um quadrado da grade */
function tileHTML({ img, title, likes, comments, attrs, badge }) {
  return `<button class="tile" type="button" ${attrs}>
    <img src="${img}" alt="" loading="lazy">
    ${badge ? `<span class="tile__badge">${icon(badge)}</span>` : ''}
    <span class="tile__over"><strong>${title}</strong>
      <span><i>${icon('i-heart-fill')} ${likes}</i><i>${icon('i-comment')} ${comments}</i></span>
    </span>
  </button>`;
}

function renderProfileGrid() {
  const tiles = POSTS.map((p, i) => tileHTML({
    img: p.img, title: p.title, likes: fmt(likeCount(p)), comments: commentsOf(p).length,
    attrs: `data-action="open-post" data-index="${i}" aria-label="Abrir publicação: ${esc(p.title)}"`,
  }));
  tiles.push(tileHTML({ img: 'assets/img/carrossel-capa.svg', title: 'Análise: As Formigas', likes: '11.204', comments: '12 slides',
    attrs: 'data-route-go="carrossel" aria-label="Abrir carrossel de análise"', badge: 'i-layers' }));
  tiles.push(tileHTML({ img: 'assets/img/post-3.svg', title: 'Reels · 60 s', likes: fmt(8432 + (state.reelLiked ? 1 : 0)), comments: 'vídeo',
    attrs: 'data-route-go="reels" aria-label="Abrir Reels"', badge: 'i-reels' }));
  $('#profileGrid').innerHTML = tiles.join('');
}

function renderSavedGrid() {
  const saved = POSTS.map((p, i) => [p, i]).filter(([p]) => state.saved.has(p.id));
  $('#savedGrid').innerHTML = saved.map(([p, i]) => tileHTML({
    img: p.img, title: p.title, likes: fmt(likeCount(p)), comments: commentsOf(p).length,
    attrs: `data-action="open-post" data-index="${i}" aria-label="Abrir publicação salva: ${esc(p.title)}"`,
  })).join('');
  $('#savedEmpty').hidden = saved.length > 0;
}

function initTabs() {
  $$('.tab').forEach((tab) => tab.addEventListener('click', () => {
    $$('.tab').forEach((t) => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', String(t === tab)); });
    $$('.tab-panel').forEach((p) => p.classList.toggle('is-active', p.dataset.panel === tab.dataset.tab));
    if (tab.dataset.tab === 'saved') renderSavedGrid();
  }));
}

function renderStrips() {
  $('#storiesRow').innerHTML = STORIES.map((s, i) => `
    <button class="bubble" type="button" data-action="open-story" data-story="${i}">
      <span class="bubble__ring"><span class="bubble__inner"><img src="${s.thumb}" alt=""></span></span>
      <span class="bubble__label">${s.label}</span>
    </button>`).join('');

  $('#highlightsRow').innerHTML = Object.entries(HIGHLIGHTS).map(([key, h]) => `
    <button class="bubble" type="button" data-action="open-hl" data-hl="${key}">
      <span class="bubble__ring bubble__ring--hl"><span class="bubble__inner">${icon(h.icon)}</span></span>
      <span class="bubble__label hl-word">${h.title}</span>
    </button>`).join('');
}

/* ==========================================================================
   6. FEED E PUBLICAÇÕES
   ========================================================================== */
const likeCount = (p) => p.likes + (state.liked.has(p.id) ? 1 : 0);
const commentsOf = (p) => [...p.comments, ...(state.extra[p.id] || [])];

function commentHTML(c, postId, n) {
  const key = `${postId}:${n}`;
  const liked = state.likedComments.has(key);
  return `<li class="comment">
    <span class="comment__av" style="background:${avatarColor(c.u)}">${esc(c.u[0].toUpperCase())}</span>
    <div>
      <span class="comment__user">${esc(c.u)}</span>${esc(c.t)}
      <div class="comment__meta">
        ${c.mine ? '<span>agora · seu comentário</span>' : '<span class="badge badge--ficcao">Comentário fictício</span>'}
        <button class="comment__like ${liked ? 'is-liked' : ''}" type="button" data-action="like-comment" data-key="${key}">${liked ? '♥ Curtido' : '♡ Curtir'}</button>
      </div>
    </div>
  </li>`;
}
const commentsListHTML = (p) => commentsOf(p).map((c, n) => commentHTML(c, p.id, n)).join('');

function actionsHTML(p) {
  const liked = state.liked.has(p.id);
  const saved = state.saved.has(p.id);
  return `
    <button class="act ${liked ? 'is-liked' : ''}" type="button" data-action="like" data-id="${p.id}" aria-pressed="${liked}" aria-label="Curtir">${icon(liked ? 'i-heart-fill' : 'i-heart')}</button>
    <button class="act" type="button" data-action="focus-comment" data-id="${p.id}" aria-label="Comentar">${icon('i-comment')}</button>
    <button class="act" type="button" data-action="share" data-share="${p.id}" aria-label="Compartilhar">${icon('i-send')}</button>
    <button class="act push ${saved ? 'is-saved' : ''}" type="button" data-action="save" data-id="${p.id}" aria-pressed="${saved}" aria-label="Salvar">${icon(saved ? 'i-bookmark-fill' : 'i-bookmark')}</button>`;
}

function captionHTML(p, clamp) {
  return `
    <h3 class="post__title">${p.title}</h3>
    <div class="caption ${clamp ? 'is-clamped' : ''}" data-caption="${p.id}">
      ${p.caption.map((c) => `<p>${tagify(c)}</p>`).join('')}
      <p class="tags">${p.tags}</p>
    </div>
    ${clamp ? `<button class="more-btn" type="button" data-action="more">… ler legenda completa</button>` : ''}`;
}

function addCommentHTML(p) {
  return `<form class="add-comment" data-add-comment="${p.id}">
    <input type="text" placeholder="Adicione um comentário…" aria-label="Adicionar comentário em ${esc(p.title)}" maxlength="220">
    <button type="submit" disabled>Publicar</button>
  </form>`;
}

function postCardHTML(p, i) {
  return `<article class="post reveal" id="card-${p.id}" aria-labelledby="t-${p.id}">
    <header class="post__head">
      <img class="post__avatar" src="assets/img/avatar.svg" alt="">
      <div><strong>lygiafagundes.telles</strong><span>Publicação ${i + 1} de 6</span></div>
      <button class="icon-btn" type="button" data-action="open-post" data-index="${i}" aria-label="Abrir em tela cheia">${icon('i-more')}</button>
    </header>
    <div class="post__media" data-media="${i}" role="button" tabindex="0" aria-label="Imagem: ${esc(p.alt)}. Dois toques para curtir, um toque para ampliar.">
      <img src="${p.img}" alt="${esc(p.alt)}" loading="lazy">
      <span class="post__num">${String(i + 1).padStart(2, '0')}/06</span>
      <span class="burst">${icon('i-heart-fill')}</span>
    </div>
    <div class="post__actions">${actionsHTML(p)}</div>
    <div class="post__body">
      <p class="post__likes"><span data-likes-for="${p.id}">${fmt(likeCount(p))}</span> curtidas <small class="badge badge--ficcao">fictícias</small></p>
      <span id="t-${p.id}" class="sr-only">${p.title}</span>
      ${captionHTML(p, true)}
      <ul class="comments" data-comments-for="${p.id}">${commentsListHTML(p)}</ul>
      ${addCommentHTML(p)}
      <time class="post__time">${p.when}</time>
    </div>
  </article>`;
}

function renderFeed() {
  $('#feedList').innerHTML = POSTS.map(postCardHTML).join('');
  // Revela os cards ao rolar
  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 }) : null;
  $$('#feedList .post').forEach((el) => (io ? io.observe(el) : el.classList.add('is-in')));
}

/** Atualiza todos os botões/contadores de um post (feed + modal + grade) */
function syncPost(id) {
  const p = POSTS.find((x) => x.id === id);
  $$(`[data-likes-for="${id}"]`).forEach((el) => (el.textContent = fmt(likeCount(p))));
  $$(`.act[data-action="like"][data-id="${id}"]`).forEach((b) => {
    const on = state.liked.has(id);
    b.classList.toggle('is-liked', on);
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = icon(on ? 'i-heart-fill' : 'i-heart');
  });
  $$(`.act[data-action="save"][data-id="${id}"]`).forEach((b) => {
    const on = state.saved.has(id);
    b.classList.toggle('is-saved', on);
    b.setAttribute('aria-pressed', String(on));
    b.innerHTML = icon(on ? 'i-bookmark-fill' : 'i-bookmark');
  });
  $$(`[data-comments-for="${id}"]`).forEach((ul) => (ul.innerHTML = commentsListHTML(p)));
  renderProfileGrid();
}

function toggleLike(id, forceOn = false) {
  if (forceOn && state.liked.has(id)) return;
  state.liked.has(id) ? state.liked.delete(id) : state.liked.add(id);
  store.set('mnf-liked', [...state.liked]);
  syncPost(id);
}
function toggleSave(id) {
  const on = !state.saved.has(id);
  on ? state.saved.add(id) : state.saved.delete(id);
  store.set('mnf-saved', [...state.saved]);
  syncPost(id);
  renderSavedGrid();
  toast(on ? '🔖 Salvo na aba "Salvos" do perfil.' : 'Removido dos salvos.');
}

/** Coração animado ao dar dois toques */
function burst(media) {
  const b = media.querySelector('.burst');
  if (!b) return;
  b.classList.remove('is-on');
  void b.offsetWidth;
  b.classList.add('is-on');
}

/** Um toque abre o modal; dois toques curtem */
function initMediaTaps() {
  let lastTap = 0;
  let timer = null;
  document.addEventListener('click', (e) => {
    const media = e.target.closest('.post__media[data-media]');
    if (!media) return;
    const idx = Number(media.dataset.media);
    const now = Date.now();
    if (now - lastTap < 300) {
      clearTimeout(timer);
      lastTap = 0;
      toggleLike(POSTS[idx].id, true);
      burst(media);
    } else {
      lastTap = now;
      timer = setTimeout(() => PostModal.open(idx), 300);
    }
  });
  document.addEventListener('keydown', (e) => {
    const media = e.target.closest && e.target.closest('.post__media[data-media]');
    if (media && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); PostModal.open(Number(media.dataset.media)); }
  });
}

/** Formulários de comentário (feed e modal) */
function initComments() {
  document.addEventListener('input', (e) => {
    const form = e.target.closest('[data-add-comment]');
    if (form) form.querySelector('button').disabled = !e.target.value.trim();
  });
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('[data-add-comment]');
    if (!form) return;
    e.preventDefault();
    const input = form.querySelector('input');
    const text = input.value.trim();
    if (!text) return;
    const id = form.dataset.addComment;
    (state.extra[id] = state.extra[id] || []).push({ u: 'voce.visitante', t: text, mine: true });
    input.value = '';
    form.querySelector('button').disabled = true;
    syncPost(id);
    toast('💬 Comentário publicado (fica só nesta visita).');
  });
}

/** Compartilhar: usa o menu nativo do celular ou copia o link */
async function share(target) {
  const base = location.href.split('#')[0];
  const post = POSTS.find((p) => p.id === target);
  const url = post ? `${base}#post-${post.id}` : `${base}#${target === 'reels' ? 'reels' : 'perfil'}`;
  const title = post ? post.title : 'Modernistas no Feed · Lygia Fagundes Telles';
  if (navigator.share && /^https?:/.test(location.protocol)) {
    try { await navigator.share({ title, text: 'Olha esse perfil literário do Grupo 7!', url }); return; } catch { /* cancelado */ }
  }
  try {
    await navigator.clipboard.writeText(url);
    toast('🔗 Link copiado!');
  } catch {
    toast('🔗 Link: ' + url);
  }
}

/* ==========================================================================
   7. MODAL DE PUBLICAÇÃO
   ========================================================================== */
const Modals = {
  stack: [],
  open(el) {
    this.stack.push({ el, back: document.activeElement });
    el.hidden = false;
    document.body.style.overflow = 'hidden';
    const first = el.querySelector('.modal__close, [data-close]');
    if (first) setTimeout(() => first.focus(), 30);
  },
  close(el) {
    const i = this.stack.findIndex((m) => m.el === el);
    if (i < 0) return;
    const [{ back }] = this.stack.splice(i, 1);
    el.hidden = true;
    if (!this.stack.length && $('#storyViewer').hidden) document.body.style.overflow = '';
    if (back && back.focus) back.focus();
  },
  top() { return this.stack.length ? this.stack[this.stack.length - 1].el : null; },
};

const PostModal = {
  el: null, idx: 0,
  open(idx) {
    this.idx = idx;
    this.render();
    if (this.el.hidden) Modals.open(this.el);
  },
  render() {
    const p = POSTS[this.idx];
    $('#postModalMedia').innerHTML = `<div class="post__media" style="cursor:default;width:100%;height:100%;aspect-ratio:auto" title="Dois cliques para curtir">
      <img src="${p.img}" alt="${esc(p.alt)}"><span class="burst">${icon('i-heart-fill')}</span></div>`;
    $('#postModalSide').innerHTML = `
      <header class="post__head">
        <img class="post__avatar" src="assets/img/avatar.svg" alt="">
        <div><strong>lygiafagundes.telles</strong><span>Publicação ${this.idx + 1} de 6 · ${p.when}</span></div>
      </header>
      <div class="post__scroll">
        ${captionHTML(p, false)}
        <ul class="comments" data-comments-for="${p.id}">${commentsListHTML(p)}</ul>
      </div>
      <div class="post__foot">
        <div class="post__actions" style="padding:6px 0 0">${actionsHTML(p)}</div>
        <p class="post__likes"><span data-likes-for="${p.id}">${fmt(likeCount(p))}</span> curtidas <small class="badge badge--ficcao">fictícias</small></p>
        ${addCommentHTML(p)}
      </div>`;
    this.el.setAttribute('aria-label', 'Publicação: ' + p.title);
    $('#postPrev').disabled = this.idx === 0;
    $('#postNext').disabled = this.idx === POSTS.length - 1;
  },
  step(d) {
    const n = this.idx + d;
    if (n < 0 || n >= POSTS.length) return;
    this.idx = n;
    this.render();
  },
  init() {
    this.el = $('#postModal');
    $('#postPrev').addEventListener('click', () => this.step(-1));
    $('#postNext').addEventListener('click', () => this.step(1));
    // Dois cliques na imagem do modal: curtir
    $('#postModalMedia').addEventListener('dblclick', () => {
      toggleLike(POSTS[this.idx].id, true);
      burst($('#postModalMedia .post__media'));
    });
  },
};

/* ==========================================================================
   8. DESTAQUES
   ========================================================================== */
const Highlight = {
  el: null, key: null,
  open(key, tab = 0) {
    const h = HIGHLIGHTS[key];
    if (!h) return;
    this.key = key;
    $('#hlTitle').textContent = h.title;
    $('#hlIcon').innerHTML = `<span>${icon(h.icon)}</span>`;
    $('#hlTabs').innerHTML = h.tabs.map((t, i) => `<button type="button" data-hl-tab="${i}">${t.name}</button>`).join('');
    this.tab(tab);
    if (this.el.hidden) Modals.open(this.el);
  },
  tab(i) {
    const h = HIGHLIGHTS[this.key];
    $$('#hlTabs button').forEach((b, n) => b.classList.toggle('is-active', n === i));
    $('#hlBody').innerHTML = `<section>${h.tabs[i].html}</section>`;
    $('#hlBody').scrollTop = 0;
  },
  init() {
    this.el = $('#hlModal');
    $('#hlTabs').addEventListener('click', (e) => {
      const b = e.target.closest('[data-hl-tab]');
      if (b) this.tab(Number(b.dataset.hlTab));
    });
    $('#hlBody').addEventListener('click', (e) => {
      const b = e.target.closest('[data-hl-go]');
      if (b) { Modals.close(this.el); go(b.dataset.hlGo); }
    });
  },
};

/* ==========================================================================
   9. STORIES
   ========================================================================== */
const Story = {
  el: null, g: 0, f: 0, elapsed: 0, last: 0, raf: 0,
  duration: 6500, paused: false, waiting: false, holdStart: 0, back: null,

  open(g, f = 0) {
    this.back = document.activeElement;
    this.el.hidden = false;
    document.body.style.overflow = 'hidden';
    this.show(g, f);
    this.paused = false;
    this.setPauseIcon();
    cancelAnimationFrame(this.raf);
    this.last = performance.now();
    this.raf = requestAnimationFrame((t) => this.tick(t));
  },
  close() {
    cancelAnimationFrame(this.raf);
    this.el.hidden = true;
    if (!Modals.stack.length) document.body.style.overflow = '';
    if (this.back && this.back.focus) this.back.focus();
  },
  show(g, f) {
    this.g = g; this.f = f; this.elapsed = 0;
    const group = STORIES[g];
    const frame = group.frames[f];
    this.waiting = Boolean(frame.interactive);
    this.el.classList.toggle('has-interaction', this.waiting);

    $('#storyBars').innerHTML = group.frames.map((_, i) => `<span class="${i < f ? 'is-done' : ''}"><i></i></span>`).join('');
    $('#storyLabel').textContent = `${group.label} · ${f + 1}/${group.frames.length}`;
    const frameEl = $('#storyFrame');
    frameEl.className = 'story__frame ' + frame.bg;
    const content = $('#storyContent');
    content.classList.remove('is-in');
    content.innerHTML = frame.html;
    void content.offsetWidth;
    content.classList.add('is-in');

    // marca como visto
    $$(`.bubble[data-story="${g}"]`).forEach((b) => b.classList.add('is-seen'));
    if (g === 0) $('.avatar-ring').classList.add('is-seen');
  },
  tick(now) {
    const dt = now - this.last;
    this.last = now;
    if (!this.paused && !this.waiting) {
      this.elapsed += dt;
      const bar = $(`#storyBars span:nth-child(${this.f + 1}) i`);
      if (bar) bar.style.width = Math.min(100, (this.elapsed / this.duration) * 100) + '%';
      if (this.elapsed >= this.duration) this.next();
    }
    if (!this.el.hidden) this.raf = requestAnimationFrame((t) => this.tick(t));
  },
  next() {
    const group = STORIES[this.g];
    if (this.f < group.frames.length - 1) this.show(this.g, this.f + 1);
    else if (this.g < STORIES.length - 1) this.show(this.g + 1, 0);
    else this.close();
  },
  prev() {
    if (this.f > 0) this.show(this.g, this.f - 1);
    else if (this.g > 0) this.show(this.g - 1, STORIES[this.g - 1].frames.length - 1);
    else this.show(this.g, 0);
  },
  togglePause(force) {
    this.paused = typeof force === 'boolean' ? force : !this.paused;
    this.setPauseIcon();
  },
  setPauseIcon() {
    $('#storyPause').innerHTML = icon(this.paused ? 'i-play' : 'i-pause');
    $('#storyPause').setAttribute('aria-label', this.paused ? 'Continuar' : 'Pausar');
  },
  /** Depois de responder, o story continua sozinho em 4 s */
  resumeAfterAnswer() {
    this.waiting = false;
    this.el.classList.remove('has-interaction');
    this.elapsed = this.duration - 4000;
  },
  handlePoll(btn) {
    const box = btn.closest('[data-poll]');
    if (box.dataset.done) return;
    box.dataset.done = '1';
    const opts = $$('[data-poll-opt]', box);
    const votes = opts.map((o) => Number(o.dataset.base));
    const pick = Number(btn.dataset.pollOpt);
    votes[pick] += 1;
    const total = votes.reduce((a, b) => a + b, 0);
    opts.forEach((o, i) => {
      const pct = Math.round((votes[i] / total) * 100);
      o.disabled = true;
      o.classList.toggle('is-pick', i === pick);
      o.querySelector('b').textContent = pct + '%';
      requestAnimationFrame(() => (o.querySelector('.fill').style.width = pct + '%'));
    });
    const msgs = [
      'Que ótimo! Então você já sentiu a tensão das noites no sótão. Confira se concorda com a nossa análise no carrossel.',
      'Agora é a hora: o conto é curto e dá para ler em uma tarde. O carrossel ajuda a entender sem estragar a leitura.',
      'Sem problema! Este perfil foi feito para despertar a curiosidade. Comece pelo post "As Formigas" no feed.',
    ];
    const fb = $('[data-poll-fb]', box);
    fb.textContent = msgs[pick];
    fb.hidden = false;
    this.resumeAfterAnswer();
    this.elapsed = this.duration - 6000;
  },
  handleQuiz(btn) {
    const box = btn.closest('[data-squiz]');
    if (box.dataset.done) return;
    box.dataset.done = '1';
    const right = btn.hasAttribute('data-right');
    $$('[data-sq]', box).forEach((o) => {
      o.disabled = true;
      if (o.hasAttribute('data-right')) o.classList.add('is-right');
    });
    if (!right) btn.classList.add('is-wrong');
    const fb = $('[data-sq-fb]', box);
    fb.innerHTML = right
      ? '<strong>✅ Resposta correta!</strong> A cada manhã os ossos aparecem em outra posição, como se o esqueleto estivesse sendo montado. Essa "montagem" alimenta o suspense.'
      : '<strong>❌ Não foi dessa vez.</strong> As formigas não levam os ossos embora: elas parecem reorganizá-los, montando o esqueleto aos poucos.';
    fb.hidden = false;
    this.resumeAfterAnswer();
    this.elapsed = this.duration - 7000;
  },
  init() {
    this.el = $('#storyViewer');
    const nextTap = $('#storyNextTap');
    const prevTap = $('#storyPrevTap');
    // Segurar = pausar; soltar = continuar
    [nextTap, prevTap].forEach((b) => {
      b.addEventListener('pointerdown', () => { this.holdStart = Date.now(); this.togglePause(true); });
      b.addEventListener('pointerup', () => this.togglePause(false));
      b.addEventListener('pointerleave', () => { if (this.holdStart) this.togglePause(false); });
    });
    nextTap.addEventListener('click', () => { if (Date.now() - this.holdStart < 250) this.next(); this.holdStart = 0; });
    prevTap.addEventListener('click', () => { if (Date.now() - this.holdStart < 250) this.prev(); this.holdStart = 0; });
    $('#storyPause').addEventListener('click', () => this.togglePause());
    $$('[data-close-story]').forEach((b) => b.addEventListener('click', () => this.close()));
    $('#storyContent').addEventListener('click', (e) => {
      const poll = e.target.closest('[data-poll-opt]');
      if (poll) return this.handlePoll(poll);
      const sq = e.target.closest('[data-sq]');
      if (sq) return this.handleQuiz(sq);
      const goBtn = e.target.closest('[data-story-go]');
      if (goBtn) {
        const [type, val] = goBtn.dataset.storyGo.split(':');
        this.close();
        if (type === 'hl') Highlight.open(val);
        if (type === 'route') go(val);
      }
    });
  },
};

/* ==========================================================================
   10. CARROSSEL
   ========================================================================== */
const Carousel = {
  i: 0, n: SLIDES.length,
  init() {
    const track = $('#carTrack');
    track.innerHTML = SLIDES.map((s, i) => `
      <div class="slide ${s.cls}" role="group" aria-roledescription="slide" aria-label="${i + 1} de ${SLIDES.length}">
        ${s.cls === 'slide--cover' ? s.html : `<div class="slide__body">${s.html}</div><svg class="slide__ant"><use href="#i-ant"/></svg>`}
      </div>`).join('');
    $('#carDots').innerHTML = SLIDES.map((_, i) => `<button type="button" role="tab" aria-label="Ir para o slide ${i + 1}"></button>`).join('');

    $('#carPrev').addEventListener('click', () => this.go(this.i - 1));
    $('#carNext').addEventListener('click', () => this.go(this.i + 1));
    $('#carDots').addEventListener('click', (e) => {
      const b = e.target.closest('button');
      if (b) this.go([...b.parentNode.children].indexOf(b));
    });
    $('#carousel').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); this.go(this.i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); this.go(this.i - 1); }
    });
    this.initSwipe();

    // Ações e legenda do post-carrossel
    $('[data-post-actions="carrossel"]').innerHTML = `
      <button class="act" type="button" data-action="like-carousel" aria-pressed="false" aria-label="Curtir">${icon('i-heart')}</button>
      <button class="act" type="button" data-action="share" data-share="carrossel" aria-label="Compartilhar">${icon('i-send')}</button>
      <button class="act push" type="button" data-action="go-quiz" aria-label="Ir para o quiz" title="Testar no quiz">${icon('i-quiz')}</button>`;
    $('#carCaption').innerHTML = `
      <p class="post__likes"><span id="carLikes">11.204</span> curtidas <small class="badge badge--ficcao">fictícias</small></p>
      <p><strong>lygiafagundes.telles</strong> Arraste para o lado e monte, slide a slide, a leitura de <em>As Formigas</em>, como as formigas montam o esqueleto. 🐜 Fatos históricos estão marcados como ${TAG.F}; interpretações do grupo, como ${TAG.L}.</p>
      <p class="tags">#AnáliseLiterária #AsFormigas #LygiaFagundesTelles #Carrossel</p>
      <ul class="comments">
        ${commentHTML({ u: 'prof.leituras', t: 'Gostei de verem o espaço como personagem: a casa "com olhos" prepara o leitor para ser observado também.' }, 'car', 0)}
        ${commentHTML({ u: 'leitora.do.sotao', t: 'O slide da hesitação explicou por que eu fiquei sem saber se era sonho ou não. É de propósito!' }, 'car', 1)}
      </ul>`;
    this.go(0, true);
  },
  go(i, silent) {
    this.i = Math.max(0, Math.min(this.n - 1, i));
    $('#carTrack').style.transform = `translateX(-${this.i * 100}%)`;
    $$('#carTrack .slide').forEach((s, n) => {
      s.classList.toggle('is-current', n === this.i);
      s.setAttribute('aria-hidden', String(n !== this.i));
    });
    $$('#carDots button').forEach((d, n) => { d.classList.toggle('is-active', n === this.i); d.setAttribute('aria-selected', String(n === this.i)); });
    $('#carCounter').textContent = `${this.i + 1}/${this.n}`;
    $('#carPrev').disabled = this.i === 0;
    $('#carNext').disabled = this.i === this.n - 1;
    const body = $$('#carTrack .slide')[this.i].querySelector('.slide__body');
    if (body) body.scrollTop = 0;
    if (!silent && this.i === this.n - 1) toast('🦴 Análise completa! Teste o que aprendeu no quiz.');
  },
  initSwipe() {
    const box = $('#carousel');
    const track = $('#carTrack');
    let x0 = null, y0 = null, dx = 0, locked = null;
    box.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      x0 = e.clientX; y0 = e.clientY; dx = 0; locked = null;
      try { box.setPointerCapture(e.pointerId); } catch { /* sem captura */ }
    });
    box.addEventListener('pointermove', (e) => {
      if (x0 === null) return;
      dx = e.clientX - x0;
      const dy = e.clientY - y0;
      if (locked === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) locked = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y';
      if (locked === 'x') {
        box.classList.add('is-dragging');
        const w = box.clientWidth;
        track.style.transform = `translateX(calc(-${this.i * 100}% + ${dx}px))`;
        if (Math.abs(dx) > w) dx = Math.sign(dx) * w;
      }
    });
    const end = () => {
      if (x0 === null) return;
      box.classList.remove('is-dragging');
      if (locked === 'x' && Math.abs(dx) > box.clientWidth * 0.18) this.go(this.i + (dx < 0 ? 1 : -1));
      else this.go(this.i, true);
      x0 = null;
    };
    box.addEventListener('pointerup', end);
    box.addEventListener('pointercancel', end);
    box.addEventListener('pointerleave', end);
  },
};

/* ==========================================================================
   11. REELS
   ========================================================================== */
const Reel = {
  t: 0, playing: false, last: 0, raf: 0, current: -1, sub: -1,
  sound: false, voice: false, audio: null,

  init() {
    $('#reelStage').innerHTML = REEL.map((b, i) => `
      <div class="scene ${b.img ? '' : 'scene--fade-in-black'}" data-scene="${i}" data-tr="${b.tr}">
        ${b.img ? `<img src="${b.img}" alt="">` : ''}
        ${b.ants ? `<div class="scene__ants">${icon('i-ant').repeat(5)}</div>` : ''}
        ${b.title ? `<div class="scene__title"><strong>${b.title[0]}</strong><span>${b.title[1]}</span></div>` : ''}
      </div>`).join('');

    const time = (s) => `0:${String(Math.floor(s)).padStart(2, '0')}`.replace('0:60', '1:00');
    $('#reelScript').innerHTML = REEL.map((b, i) => `
      <li data-seek="${i}"><span class="script__t">${time(b.t0)}–${time(b.t1)}</span>
        <p class="script__txt">"${b.caps.join(' ')}"<span class="script__sub">Legenda em 2 blocos · ${(b.t1 - b.t0).toFixed(1).replace('.', ',')} s</span></p></li>`).join('');
    $('#reelScenes').innerHTML = REEL.map((b, i) => `
      <li data-seek="${i}"><span class="script__t">Cena ${i + 1}</span>
        <p class="script__txt">${b.cena}<span class="script__sub">Transição: ${b.trans}</span></p></li>`).join('');

    $('#reelPlay').addEventListener('click', () => this.toggle());
    $('#reelBigPlay').addEventListener('click', (e) => { e.stopPropagation(); this.toggle(); });
    $('#reel').addEventListener('click', (e) => { if (!e.target.closest('button')) this.toggle(); });
    $('#reelRestart').addEventListener('click', () => { this.seek(0); this.play(); });
    $('#reelSound').addEventListener('click', () => this.toggleSound());
    $('#reelVoice').addEventListener('click', () => this.toggleVoice());
    $$('[data-seek]').forEach((li) => li.addEventListener('click', () => { this.seek(REEL[Number(li.dataset.seek)].t0); this.play(); }));
    $$('[data-reel-tab]').forEach((b) => b.addEventListener('click', () => {
      $$('[data-reel-tab]').forEach((x) => x.classList.toggle('is-active', x === b));
      $$('[data-reel-panel]').forEach((p) => p.classList.toggle('is-active', p.dataset.reelPanel === b.dataset.reelTab));
    }));
    if (!('speechSynthesis' in window)) { $('#reelVoice').disabled = true; $('#reelVoice').title = 'Seu navegador não tem voz sintetizada'; }
    this.render(true);
  },
  toggle() { this.playing ? this.pause() : this.play(); },
  play() {
    if (this.t >= REEL_DURATION) this.seek(0);
    this.playing = true;
    $('#reel').classList.add('is-playing');
    $('#reelPlay').innerHTML = icon('i-pause');
    $('#reelPlay').setAttribute('aria-label', 'Pausar');
    if (this.sound) Ambient.start();
    if (this.voice) this.speak(true);
    this.last = performance.now();
    cancelAnimationFrame(this.raf);
    this.raf = requestAnimationFrame((t) => this.tick(t));
  },
  pause() {
    this.playing = false;
    $('#reel').classList.remove('is-playing');
    $('#reelPlay').innerHTML = icon('i-play');
    $('#reelPlay').setAttribute('aria-label', 'Reproduzir');
    cancelAnimationFrame(this.raf);
    Ambient.stop();
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  },
  seek(t) {
    this.t = t;
    this.current = -1;
    this.sub = -1;
    if ('speechSynthesis' in window) speechSynthesis.cancel();
    this.render(true);
  },
  tick(now) {
    this.t += (now - this.last) / 1000;
    this.last = now;
    if (this.t >= REEL_DURATION) {
      this.t = REEL_DURATION;
      this.render();
      this.pause();
      toast('🎬 Fim do Reels. Que tal ler o conto?');
      return;
    }
    this.render();
    if (this.playing) this.raf = requestAnimationFrame((t) => this.tick(t));
  },
  render(force) {
    const t = this.t;
    let idx = REEL.findIndex((blk) => t >= blk.t0 && t < blk.t1);
    if (idx === -1) idx = REEL.length - 1;
    const b = REEL[idx];
    const sub = t < (b.t0 + b.t1) / 2 ? 0 : 1;
    if (idx !== this.current || force) {
      $$('.scene').forEach((s, i) => s.classList.toggle('is-on', i === idx));
      $$('#reelScript li, #reelScenes li').forEach((li) => li.classList.toggle('is-now', Number(li.dataset.seek) === idx));
      const changed = idx !== this.current;
      this.current = idx;
      if (changed && this.playing && this.voice) this.speak();
    }
    if (sub !== this.sub || force) {
      this.sub = sub;
      const cap = $('#reelCaption');
      cap.classList.remove('is-in');
      cap.innerHTML = `<span>${b.caps[sub]}</span>`;
      void cap.offsetWidth;
      cap.classList.add('is-in');
    }
    $('#reelBar').style.width = (t / REEL_DURATION) * 100 + '%';
    const s = Math.floor(t);
    $('#reelTime').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} / 1:00`;
  },
  speak(fromStart) {
    if (!('speechSynthesis' in window)) return;
    speechSynthesis.cancel();
    const b = REEL[this.current < 0 ? 0 : this.current];
    const text = fromStart && this.sub === 1 ? b.caps[1] : b.caps.join(' ');
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    u.rate = 1;
    const v = speechSynthesis.getVoices().find((x) => /pt(-|_)BR/i.test(x.lang));
    if (v) u.voice = v;
    speechSynthesis.speak(u);
  },
  toggleSound() {
    this.sound = !this.sound;
    $('#reelSound').setAttribute('aria-pressed', String(this.sound));
    $('#reelSound').innerHTML = `${icon(this.sound ? 'i-volume' : 'i-mute')}<span class="ctrl__lbl">Trilha</span>`;
    if (this.sound && this.playing) Ambient.start();
    if (!this.sound) Ambient.stop();
    toast(this.sound ? '🎵 Trilha ambiente ligada (gerada pelo navegador).' : 'Trilha desligada.');
  },
  toggleVoice() {
    this.voice = !this.voice;
    $('#reelVoice').setAttribute('aria-pressed', String(this.voice));
    if (!this.voice && 'speechSynthesis' in window) speechSynthesis.cancel();
    if (this.voice && this.playing) this.speak();
    toast(this.voice ? '🎙️ Narração por voz sintetizada ligada.' : 'Narração desligada.');
  },
};

/** Trilha original gerada com Web Audio API: acorde grave + "passinhos" */
const Ambient = {
  ctx: null, master: null, nodes: [], stepTimer: null,
  start() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return toast('Seu navegador não suporta Web Audio.');
    if (this.ctx) { this.ctx.resume(); this.fade(0.12); this.steps(); return; }
    const ctx = (this.ctx = new AC());
    const master = (this.master = ctx.createGain());
    master.gain.value = 0;
    master.connect(ctx.destination);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    filter.connect(master);

    // Acorde grave (Lá menor) em ondas suaves
    [55, 82.41, 110, 130.81].forEach((f, i) => {
      const o = ctx.createOscillator();
      o.type = i === 2 ? 'triangle' : 'sine';
      o.frequency.value = f;
      o.detune.value = (i - 1.5) * 4;
      const g = ctx.createGain();
      g.gain.value = [0.5, 0.3, 0.14, 0.08][i];
      o.connect(g).connect(filter);
      o.start();
      this.nodes.push(o);
    });
    // LFO lento no filtro, para "respirar"
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 180;
    lfo.connect(lfoGain).connect(filter.frequency);
    lfo.start();
    this.nodes.push(lfo);

    this.fade(0.12);
    this.steps();
  },
  /** Pequenos cliques aleatórios, como passos de formigas */
  steps() {
    clearTimeout(this.stepTimer);
    const ctx = this.ctx;
    const tick = () => {
      if (!ctx || ctx.state !== 'running') return;
      const len = 0.03;
      const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 2500 + Math.random() * 2000;
      const g = ctx.createGain();
      g.gain.value = 0.25;
      src.connect(hp).connect(g).connect(this.master);
      src.start();
      this.stepTimer = setTimeout(tick, 280 + Math.random() * 700);
    };
    this.stepTimer = setTimeout(tick, 400);
  },
  fade(to) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(to, now + 1.2);
  },
  stop() {
    if (!this.ctx) return;
    clearTimeout(this.stepTimer);
    this.fade(0);
    setTimeout(() => { if (this.ctx && !Reel.playing) this.ctx.suspend(); }, 1300);
  },
};

/* ==========================================================================
   12. QUIZ
   ========================================================================== */
const Quiz = {
  i: 0, score: 0, answers: [],
  start() { this.i = 0; this.score = 0; this.answers = []; this.render(); },
  render() {
    const box = $('#quizBox');
    if (this.i >= QUIZ.length) return this.end();
    const q = QUIZ[this.i];
    box.innerHTML = `
      <div class="quiz__top"><span>Pergunta ${this.i + 1} de ${QUIZ.length}</span><span>⭐ ${this.score} ponto${this.score === 1 ? '' : 's'}</span></div>
      <div class="quiz__bar"><span style="width:${(this.i / QUIZ.length) * 100}%"></span></div>
      <p class="quiz__q">${q.q}</p>
      <div class="quiz__opts">${q.o.map((o, n) => `<button class="opt" type="button" data-opt="${n}"><span class="opt__k">${'ABCD'[n]}</span><span>${o}</span></button>`).join('')}</div>
      <div data-fb></div>`;
    $$('.opt', box).forEach((b) => b.addEventListener('click', () => this.answer(Number(b.dataset.opt))));
  },
  answer(n) {
    const q = QUIZ[this.i];
    const ok = n === q.a;
    if (ok) this.score++;
    this.answers.push(ok);
    const opts = $$('#quizBox .opt');
    opts.forEach((b, k) => {
      b.disabled = true;
      if (k === q.a) b.classList.add('is-right');
      if (k === n && !ok) b.classList.add('is-wrong');
    });
    $('#quizBox .quiz__top span:last-child').textContent = `⭐ ${this.score} ponto${this.score === 1 ? '' : 's'}`;
    $('#quizBox .quiz__bar span').style.width = ((this.i + 1) / QUIZ.length) * 100 + '%';
    $('[data-fb]').innerHTML = `
      <div class="feedback ${ok ? 'feedback--ok' : 'feedback--no'}" role="status">
        <strong>${ok ? '✅ Correto!' : '❌ Resposta incorreta.'}</strong>${q.e}
      </div>
      <button class="btn btn--primary quiz__next" type="button">${this.i === QUIZ.length - 1 ? 'Ver resultado' : 'Próxima'} ${icon('i-right')}</button>
      <div style="clear:both"></div>`;
    const nextBtn = $('#quizBox .quiz__next');
    nextBtn.addEventListener('click', () => { this.i++; this.render(); });
    nextBtn.focus({ preventScroll: true });
  },
  end() {
    const pct = Math.round((this.score / QUIZ.length) * 100);
    const best = Math.max(store.get('mnf-best', 0), this.score);
    store.set('mnf-best', best);
    const msg = pct >= 90 ? 'Leitura de mestre! Você montaria o esqueleto antes das formigas. 🐜'
      : pct >= 60 ? 'Muito bem! Você entendeu o conto. Revise os pontos que errou no carrossel.'
      : 'Vale reler! Passe pelo carrossel de análise e tente de novo.';
    $('#quizBox').innerHTML = `
      <div class="quiz__end">
        <div class="score-ring" style="--p:${pct}"><div>${this.score}/${QUIZ.length}<small>${pct}% de acertos</small></div></div>
        <h3>${msg}</h3>
        <p class="hint">Seu recorde neste navegador: ${best}/${QUIZ.length}</p>
        <ol class="review">${QUIZ.map((q, n) => `<li><span class="${this.answers[n] ? 'ok' : 'no'}">${this.answers[n] ? '✔' : '✘'}</span> ${q.q}</li>`).join('')}</ol>
        <p style="margin-top:20px;display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <button class="btn btn--primary" type="button" data-quiz-restart>${icon('i-refresh')} Refazer</button>
          <button class="btn" type="button" data-route-go="carrossel">${icon('i-layers')} Rever a análise</button>
        </p>
      </div>`;
    $('[data-quiz-restart]').addEventListener('click', () => this.start());
  },
};

/* ==========================================================================
   13. MENSAGENS (DM)
   ========================================================================== */
const DM = {
  el: null, started: false,
  open() {
    if (this.el.hidden) Modals.open(this.el);
    $('#dmDot').classList.add('is-hidden');
    if (!this.started) {
      this.started = true;
      this.bot('Olá! 👋 Este é um perfil fictício criado pelo Grupo 7 (Informática). As respostas aqui são automáticas, escritas pelo grupo, e não são falas de Lygia Fagundes Telles.');
      setTimeout(() => this.bot('Escolha um assunto abaixo ou escreva sua pergunta.'), 900);
    }
    setTimeout(() => $('#dmInput').focus(), 60);
  },
  add(text, who) {
    const body = $('#dmBody');
    const m = document.createElement('div');
    m.className = `msg msg--${who}`;
    m.textContent = text;
    body.appendChild(m);
    body.scrollTop = body.scrollHeight;
  },
  bot(text) {
    const body = $('#dmBody');
    const typing = document.createElement('div');
    typing.className = 'msg msg--in msg--typing';
    typing.innerHTML = '<i></i><i></i><i></i>';
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    setTimeout(() => { typing.remove(); this.add(text, 'in'); }, 650);
  },
  reply(q) {
    const s = q.toLowerCase();
    const hit = DM_REPLIES.find((r) => r.k.some((k) => s.includes(k)));
    this.bot(hit ? hit.r : 'Boa pergunta! Ainda não temos resposta automática para isso. Dica: confira os destaques VIDA, OBRAS e ESTILO no perfil.');
  },
  send(text) {
    if (!text.trim()) return;
    this.add(text.trim(), 'out');
    this.reply(text);
  },
  init() {
    this.el = $('#dmModal');
    $('#dmChips').innerHTML = DM_CHIPS.map((c) => `<button class="chip" type="button">${c}</button>`).join('');
    $('#dmChips').addEventListener('click', (e) => { const c = e.target.closest('.chip'); if (c) this.send(c.textContent); });
    $('#dmForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.send($('#dmInput').value);
      $('#dmInput').value = '';
    });
  },
};

/* ==========================================================================
   14. EXPERIÊNCIA DIGITAL E MODO APRESENTAÇÃO
   ========================================================================== */
function renderExperience() {
  $('#featureList').innerHTML = FEATURES.map((f, i) => `
    <button class="feature" type="button" data-action="${f.act}">
      <span class="feature__n">${String(i + 1).padStart(2, '0')}</span>
      <strong>${f.t}</strong><span>${f.d}</span><em>▶ Testar</em>
    </button>`).join('');
  $('#presentPlan').innerHTML = PLAN.map((p) => `
    <li><div><button type="button" data-route-go="${p.route}">${p.title}</button><small>${p.d}</small></div><span class="t">${p.t}</span></li>`).join('');
}

/** Demonstrações ao vivo (cada card da seção "Experiência") */
const DEMOS = {
  'demo-nav': () => { go('feed'); toast('🧭 Navegação: rota #feed carregada.'); },
  'demo-carousel': () => { go('carrossel'); setTimeout(() => Carousel.go(1), 600); },
  'demo-stories': () => Story.open(0),
  'demo-quiz': () => { go('quiz'); Quiz.start(); },
  'demo-anim': () => {
    const s = $('#splash');
    s.classList.remove('is-hidden');
    setTimeout(() => s.classList.add('is-hidden'), 1600);
  },
  'demo-modal': () => PostModal.open(1),
  'demo-buttons': () => { go('perfil'); setTimeout(() => { flash($('#followBtn')); toast('👆 Teste: Seguir, Mensagem e Compartilhar.'); }, 350); },
  'demo-responsive': () => {
    const w = window.innerWidth;
    const layout = w <= 720 ? 'celular (≤ 720 px)' : w <= 1100 ? 'tablet / tela média (≤ 1100 px)' : 'computador (> 1100 px)';
    toast(`📐 Layout atual: ${layout}. Redimensione a janela para ver mudar.`);
  },
  'demo-theme': () => toggleTheme(),
  'demo-hover': () => { go('perfil'); setTimeout(() => { flash($('#profileGrid')); toast('🖱️ Passe o mouse sobre a grade de publicações.'); }, 350); },
  'demo-progress': () => Story.open(1),
  'demo-transitions': () => {
    const seq = ['perfil', 'feed', 'carrossel', 'reels', 'quiz', 'experiencia'];
    seq.forEach((r, i) => setTimeout(() => go(r), i * 750));
    toast('✨ Tour rápido pelas transições…');
  },
};

const Present = {
  on: false, start: 0, timer: null,
  toggle() {
    this.on = !this.on;
    $('#presentBar').hidden = !this.on;
    document.body.classList.toggle('is-presenting', this.on);
    $('#presentBtn').setAttribute('aria-pressed', String(this.on));
    clearInterval(this.timer);
    if (this.on) {
      this.start = Date.now();
      this.timer = setInterval(() => this.clock(), 1000);
      this.clock();
      this.update();
      toast('🎤 Modo apresentação: use ← → para trocar de seção.');
    }
  },
  clock() {
    const s = Math.floor((Date.now() - this.start) / 1000);
    const el = $('#presentTime');
    el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    el.style.color = s > 15 * 60 ? '#FF8A80' : '';
  },
  update() {
    if (!currentRoute) return;
    const i = ROUTES.indexOf(currentRoute);
    $('#presentStep').textContent = `${i + 1}/${ROUTES.length} · ${$('#' + currentRoute).dataset.title}`;
  },
  step(d) {
    const i = ROUTES.indexOf(currentRoute);
    const n = Math.max(0, Math.min(ROUTES.length - 1, i + d));
    if (n !== i) go(ROUTES[n]);
  },
  init() {
    $('#presentBtn').addEventListener('click', () => this.toggle());
    $('#presentPrev').addEventListener('click', () => this.step(-1));
    $('#presentNext').addEventListener('click', () => this.step(1));
  },
};

/* ---------- Cliques globais (delegação de eventos) ---------- */
function initGlobalClicks() {
  document.addEventListener('click', (e) => {
    // Botões que levam a uma seção
    const routeBtn = e.target.closest('[data-route-go]');
    if (routeBtn) { go(routeBtn.dataset.routeGo); return; }

    // Fechar modais
    const closer = e.target.closest('[data-close]');
    if (closer) { Modals.close(closer.closest('.modal')); return; }

    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const a = btn.dataset.action;

    if (DEMOS[a]) { DEMOS[a](); return; }
    switch (a) {
      case 'open-post': PostModal.open(Number(btn.dataset.index)); break;
      case 'open-story': Story.open(Number(btn.dataset.story || 0)); break;
      case 'open-hl': Highlight.open(btn.dataset.hl); break;
      case 'open-dm': DM.open(); break;
      case 'like': toggleLike(btn.dataset.id); break;
      case 'save': toggleSave(btn.dataset.id); break;
      case 'share': share(btn.dataset.share); break;
      case 'focus-comment': {
        const scope = btn.closest('.post, .modal__side') || document;
        const input = scope.querySelector(`[data-add-comment="${btn.dataset.id}"] input`);
        if (input) input.focus();
        break;
      }
      case 'more': {
        const cap = btn.previousElementSibling;
        cap.classList.remove('is-clamped');
        btn.remove();
        break;
      }
      case 'like-comment': {
        const k = btn.dataset.key;
        state.likedComments.has(k) ? state.likedComments.delete(k) : state.likedComments.add(k);
        const on = state.likedComments.has(k);
        $$(`[data-key="${k}"]`).forEach((b) => { b.classList.toggle('is-liked', on); b.textContent = on ? '♥ Curtido' : '♡ Curtir'; });
        break;
      }
      case 'followers-info': toast('ℹ️ Número fictício: 1.918.000 homenageia o ano de nascimento da autora (1918).'); break;
      case 'like-reel': {
        state.reelLiked = !state.reelLiked;
        btn.classList.toggle('is-liked', state.reelLiked);
        btn.querySelector('use').setAttribute('href', state.reelLiked ? '#i-heart-fill' : '#i-heart');
        $('#reelLikes').textContent = fmt(8432 + (state.reelLiked ? 1 : 0));
        renderProfileGrid();
        break;
      }
      case 'like-carousel': {
        const on = btn.getAttribute('aria-pressed') !== 'true';
        btn.setAttribute('aria-pressed', String(on));
        btn.classList.toggle('is-liked', on);
        btn.innerHTML = icon(on ? 'i-heart-fill' : 'i-heart');
        $('#carLikes').textContent = fmt(11204 + (on ? 1 : 0));
        break;
      }
      case 'go-quiz': go('quiz'); break;
    }
  });

  $('#followBtn').addEventListener('click', toggleFollow);
}

/* ---------- Teclado ---------- */
function initKeyboard() {
  document.addEventListener('keydown', (e) => {
    const typing = /input|textarea/i.test(document.activeElement.tagName);
    // Stories abertos
    if (!$('#storyViewer').hidden) {
      if (e.key === 'Escape') Story.close();
      if (e.key === 'ArrowRight') Story.next();
      if (e.key === 'ArrowLeft') Story.prev();
      if (e.key === ' ') { e.preventDefault(); Story.togglePause(); }
      return;
    }
    // Modais abertos
    const top = Modals.top();
    if (top) {
      if (e.key === 'Escape') Modals.close(top);
      if (top.id === 'postModal' && !typing) {
        if (e.key === 'ArrowRight') PostModal.step(1);
        if (e.key === 'ArrowLeft') PostModal.step(-1);
      }
      return;
    }
    if (typing) return;
    // Modo apresentação: setas trocam a seção
    if (Present.on && (e.key === 'ArrowRight' || e.key === 'PageDown')) { e.preventDefault(); Present.step(1); }
    if (Present.on && (e.key === 'ArrowLeft' || e.key === 'PageUp')) { e.preventDefault(); Present.step(-1); }
  });
}

/* ==========================================================================
   15. INICIALIZAÇÃO
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderStrips();
  renderProfileGrid();
  renderFeed();
  renderExperience();
  renderFollow();
  initTabs();
  initMediaTaps();
  initComments();
  PostModal.init();
  Highlight.init();
  Story.init();
  Carousel.init();
  Reel.init();
  Quiz.start();
  DM.init();
  Present.init();
  initGlobalClicks();
  initKeyboard();
  initRouter();

  // Tela de abertura
  window.addEventListener('load', () => setTimeout(() => $('#splash').classList.add('is-hidden'), 700));
  setTimeout(() => $('#splash').classList.add('is-hidden'), 2500); // segurança

  // Carrega as vozes da narração (alguns navegadores carregam depois)
  if ('speechSynthesis' in window) speechSynthesis.getVoices();
});
