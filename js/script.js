/* =========================================================
   LabGalvão — scripts do site
   ========================================================= */

/* ---------------------------------------------------------
   MATERIAIS DE AULA
   Para adicionar um novo material:
     1) coloque o arquivo na pasta /arquivos
     2) acrescente uma linha nesta lista
   "modulo" vira automaticamente um botão de filtro.
   --------------------------------------------------------- */
const MATERIAIS = [
    { modulo: 'Excel 1', titulo: 'Planilha 1 — Dados de vendas', descricao: 'Planilha com dados fictícios de vendas para análise e manipulação na aula de Excel.', arquivo: 'dados_vendas.xlsx' },
    { modulo: 'Excel 1', titulo: 'Planilha 2 — Vendas por região', descricao: 'Dados fictícios de vendas por região para análise e manipulação na aula de Excel.', arquivo: 'vendas_regiao.xlsx' },
    { modulo: 'Excel 1', titulo: 'Planilha 3 — Tabela básica', descricao: 'Treinamento de inserção e exclusão de linhas e colunas.', arquivo: 'tabela_basica.xlsx' },
    { modulo: 'Excel 1', titulo: 'E1 · A1 — Exercício 1', descricao: 'Exercícios para fixação do conteúdo da aula introdutória de Excel.', arquivo: 'e1-a1-ex1.xlsx' },
    { modulo: 'Excel 1', titulo: 'E1 · A4 — Exercício 1', descricao: 'Exercícios para fixação do conteúdo da aula 4 de Excel.', arquivo: 'e1-a4-ex1.xlsx' },
    
    { modulo: 'Excel 2', titulo: 'Excel 2 — Planilha 1', descricao: 'Dados fictícios de vendas e produtos para as atividades em sala.', arquivo: 'relatorio_dinamico_vendas.xlsx' },
    { modulo: 'Excel 2', titulo: 'Excel 2 — Planilha 2', descricao: 'Gestão de atendimentos clínicos para as atividades em sala.', arquivo: 'gestao_atendimentos_clinicos.xlsx' },
    { modulo: 'Excel 2', titulo: 'Excel 2 — Planilha 3', descricao: 'Atividades com funções de texto no Excel.', arquivo: 'atividades_funcoes_texto_excel.xlsx' },
    { modulo: 'Excel 2', titulo: 'Exercícios de Tabela Dinâmica', descricao: 'Exercícios para fixação do conteúdo da aula de Tabela Dinâmica.', arquivo: 'Exercicios_Tabela_Dinamica.xlsx' },
    { modulo: 'Excel 2', titulo: 'Excel 2 — Prova', descricao: 'Planilha com dados fictícios para a prova de Excel II em sala.', arquivo: 'prova_excel_2.xlsx' },
    { modulo: 'Excel 2', titulo: 'Base de Dados TXT', descricao: 'Arquivo com dados fictícios para fixação do conteúdo.', arquivo: 'base_de_dados.txt' },
    { modulo: 'Excel 2', titulo: 'E2 - A2 – Exercício 1', descricao: 'Exercícios para fixação do conteúdo da segunda aula do módulo de Funções no Excel.', arquivo: 'e2-a2-ex1.xlsx' },
    { modulo: 'Excel 2', titulo: 'E2 - A3 – Exercício 1', descricao: 'Exercícios para fixação do conteúdo da terceira aula do módulo de Funções no Excel.', arquivo: 'e2-a3-ex1.xlsx' },
    { modulo: 'Excel 2', titulo: 'E2 - A4 – Exercício 1', descricao: 'Planilha para acompanhamento prático do conteúdo da quarta aula do módulo de Funções no Excel.', arquivo: 'e2-a4-ex1.xlsx' },
    { modulo: 'Excel 2', titulo: 'E2 - A4 – Exercício 2', descricao: 'Planilha para realização prática do conteúdo da quarta aula do módulo de Funções no Excel.', arquivo: 'e2-a4-ex2.xlsx' },
    { modulo: 'Excel 2', titulo: 'E2 - A5 – Exercício 1', descricao: 'Planilha para acompanhamento prático do conteúdo da quinta aula do módulo de Funções no Excel.', arquivo: 'e2-a5-ex1.xlsx' },
    { modulo: 'Excel 2', titulo: 'E2 - A5 – Exercício 2', descricao: 'Planilha para realização prática do conteúdo da quinta aula do módulo de Funções no Excel.', arquivo: 'e2-a5-ex2.xlsx' },
    
    { modulo: 'Excel 3', titulo: 'E3 - A1 – Exercício 1', descricao: 'Exercícios para fixação do conteúdo da primeira aula do módulo de Análise de Dados no Excel.', arquivo: 'e3-a1-ex1.xlsx' },
    { modulo: 'Excel 3', titulo: 'Dados.csv', descricao: 'Arquivo com dados fictícios para a primeira aula do módulo de Análise de Dados no Excel.', arquivo: 'dados.csv' },
    { modulo: 'Excel 3', titulo: 'Dados.txt', descricao: 'Arquivo com dados fictícios para a primeira aula do módulo de Análise de Dados no Excel.', arquivo: 'dados.txt' },
    { modulo: 'Excel 3', titulo: 'Atividade Prática - Filtros', descricao: 'Atividade prática para desenvolvimento das atividades sobre filtros no Excel.', arquivo: 'Exercicios_Excel_Filtros_Classificacao_Protecao.xlsx' },
    
    { modulo: 'Logística', titulo: 'Planilha Explicativa de Gráficos', descricao: 'Planilha de exercícios para demonstração prática dos conteúdos da aula de logística.', arquivo: 'Excel_Logistica_Graficos.xlsx' },
    { modulo: 'Logística', titulo: 'Atividade Prática - Relatório TMS', descricao: 'Atividade prática para desenvolvimento dos gráficos e Dashboard de logística.', arquivo: 'Atividade_Pratica_Relatorio_TMS.xlsx' },
];

const TODOS = 'Todos';

document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNav();
    initTyping();
    initMaterials();
    initContactForm();
    initReveal();
    document.getElementById('currentYear').textContent = new Date().getFullYear();
});

/* ---------- Tema claro/escuro ---------- */
function initTheme() {
    const root = document.documentElement;
    const btn = document.getElementById('themeToggle');
    const icon = btn.querySelector('.theme-icon');

    const paint = () => {
        const light = root.getAttribute('data-theme') === 'light';
        icon.className = (light ? 'fa-solid fa-moon' : 'fa-solid fa-sun') + ' theme-icon';
    };
    paint();

    btn.addEventListener('click', () => {
        const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('theme', next); } catch (e) { /* sem storage */ }
        paint();
    });
}

/* ---------- Navbar: menu mobile, link ativo, sombra, voltar ao topo ---------- */
function initNav() {
    const nav = document.querySelector('.nav');
    const links = document.getElementById('navLinks');
    const burger = document.getElementById('menuToggle');
    const toTop = document.getElementById('toTop');

    // Menus suspensos ("Aulas"): hover no desktop, toque no mobile
    const dropItems = Array.from(links.querySelectorAll('.nav__item'));
    const setDrop = (item, open) => {
        item.classList.toggle('is-open', open);
        const trigger = item.querySelector('.nav__trigger');
        if (trigger) trigger.setAttribute('aria-expanded', String(open));
    };
    const closeDrops = () => dropItems.forEach(item => setDrop(item, false));
    dropItems.forEach(item => {
        const trigger = item.querySelector('.nav__trigger');
        if (!trigger) return;
        trigger.addEventListener('click', () => {
            const open = !item.classList.contains('is-open');
            closeDrops();
            item.classList.remove('is-suppressed');
            setDrop(item, open);
        });
    });
    document.addEventListener('click', e => {
        if (!(e.target instanceof Element) || !e.target.closest('.nav__item')) closeDrops();
    });

    const setMenu = (open) => {
        links.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', String(open));
        burger.querySelector('i').className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
        if (!open) closeDrops();
    };
    burger.addEventListener('click', () => setMenu(!links.classList.contains('is-open')));
    links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { setMenu(false); a.blur(); }));
    // Clicou num item da lista: o ponteiro continua sobre ela, entao o :hover
    // a manteria aberta. Suprime ate o mouse sair.
    links.querySelectorAll('.dropdown a').forEach(a => a.addEventListener('click', () => {
        const item = a.closest('.nav__item');
        if (!item || !item.matches(':hover')) return;
        item.classList.add('is-suppressed');
        item.addEventListener('mouseleave', () => item.classList.remove('is-suppressed'), { once: true });
    }));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

    const onScroll = () => {
        const y = window.scrollY;
        nav.classList.toggle('is-scrolled', y > 10);
        toTop.classList.toggle('is-visible', y > 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Destaca o link da seção visível
    if ('IntersectionObserver' in window) {
        const map = new Map();
        links.querySelectorAll('a[href^="#"]').forEach(a => {
            const sec = document.querySelector(a.getAttribute('href'));
            if (sec) map.set(sec, a);
        });
        const visible = new Set();
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) visible.add(entry.target);
                else visible.delete(entry.target);
            });
            // Vence a ultima secao visivel na ordem do documento
            let current = null;
            map.forEach((a, sec) => { if (visible.has(sec)) current = a; });
            if (current) {
                links.querySelectorAll('a, .nav__trigger').forEach(el => el.classList.remove('is-active'));
                current.classList.add('is-active');
                // Link dentro de um menu suspenso: acende o botao que o contem
                const item = current.closest('.nav__item');
                const trigger = item && item.querySelector('.nav__trigger');
                if (trigger) trigger.classList.add('is-active');
            }
        }, { rootMargin: '-45% 0px -50% 0px' });
        map.forEach((_, sec) => io.observe(sec));
    }
}

/* ---------- Efeito de digitação ---------- */
function initTyping() {
    const el = document.getElementById('typing-text');
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const phrases = [
        'Professor de Informática',
        'Desenvolvedor Full-Stack',
        'Desenvolvimento Web',
        'Projetos IoT com ESP32',
        'Analista de Logística e Sistemas',
        'Aprendendo e Compartilhando Conhecimento'
    ];
    let p = 0, c = phrases[0].length, deleting = true;

    const tick = () => {
        const word = phrases[p];
        if (deleting) {
            c--;
            el.textContent = word.slice(0, c);
            if (c === 0) { deleting = false; p = (p + 1) % phrases.length; return setTimeout(tick, 400); }
            return setTimeout(tick, 45);
        }
        c++;
        el.textContent = phrases[p].slice(0, c);
        if (c === phrases[p].length) { deleting = true; return setTimeout(tick, 1800); }
        setTimeout(tick, 90);
    };
    setTimeout(tick, 1800);
}

/* ---------- Materiais de aula ---------- */
function initMaterials() {
    const grid = document.getElementById('materialsGrid');
    const filters = document.getElementById('materialFilters');
    const search = document.getElementById('materialSearch');
    const empty = document.getElementById('materialsEmpty');

    const modulos = [TODOS, ...new Set(MATERIAIS.map(m => m.modulo))];
    let ativo = TODOS;

    const normalizar = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

    filters.innerHTML = modulos.map(mod =>
        `<button type="button" class="filter-btn" role="tab" data-mod="${mod}" aria-selected="${mod === ativo}">${mod}</button>`
    ).join('');

    const render = () => {
        const q = normalizar(search.value.trim());
        const lista = MATERIAIS.filter(m =>
            (ativo === TODOS || m.modulo === ativo) &&
            (!q || normalizar(`${m.titulo} ${m.descricao} ${m.modulo}`).includes(q))
        );
        grid.innerHTML = lista.map((m, i) => `
            <article class="material" style="animation-delay:${i * 40}ms">
                <div class="material__top">
                    <span class="material__icon"><i class="fa-solid fa-file-excel"></i></span>
                    <span class="material__tag">${m.modulo}</span>
                </div>
                <h3>${m.titulo}</h3>
                <p>${m.descricao}</p>
                <a href="./arquivos/${m.arquivo}" download="${m.arquivo}" class="btn btn--ghost btn--sm">
                    <i class="fa-solid fa-download"></i> Baixar planilha
                </a>
            </article>`).join('');
        empty.hidden = lista.length > 0;
    };

    filters.addEventListener('click', e => {
        const btn = e.target.closest('.filter-btn');
        if (!btn) return;
        ativo = btn.dataset.mod;
        filters.querySelectorAll('.filter-btn').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
        render();
    });
    search.addEventListener('input', render);
    render();
}

/* ---------- Formulário de contato (Formspree) ---------- */
function initContactForm() {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');
    const btn = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', async e => {
        e.preventDefault();
        btn.disabled = true;
        status.className = 'form-status';
        status.textContent = 'Enviando...';

        try {
            const res = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' },
            });
            if (res.ok) {
                status.className = 'form-status ok';
                status.textContent = 'Mensagem enviada com sucesso! Obrigado.';
                form.reset();
            } else {
                const data = await res.json().catch(() => ({}));
                status.className = 'form-status err';
                status.textContent = data.errors
                    ? 'Erro ao enviar: ' + data.errors.map(er => er.message).join(', ')
                    : 'Houve um problema no envio. Tente novamente.';
            }
        } catch (err) {
            console.error('Erro de rede:', err);
            status.className = 'form-status err';
            status.textContent = 'Erro de conexão. Verifique sua internet.';
        } finally {
            btn.disabled = false;
        }
    });
}

/* ---------- Animação ao rolar ---------- */
function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        els.forEach(el => el.classList.add('is-visible'));
        return;
    }
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
}
