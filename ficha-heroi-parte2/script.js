const META_XP = 100;
const XP_POR_CLIQUE = 25;
const NIVEL_MAXIMO = 5;
const TITULOS_NIVEL = ['Recruta', 'Investigador', 'Agente', 'Veterano', 'Mestre do Arquivo'];

const ATRIBUTOS_CONDICAO = [
    { sigla: 'PV', barra: 'barra-pv', texto: 'texto-pv', atual: 31, max: 38, limite: 60, porNivel: 6 },
    { sigla: 'SAN', barra: 'barra-sanidade', texto: 'texto-sanidade', atual: 34, max: 50, limite: 70, porNivel: 5 },
    { sigla: 'PE', barra: 'barra-esforco', texto: 'texto-esforco', atual: 38, max: 49, limite: 65, porNivel: 5 }
];

const PERICIA_TREINADA_POR_NIVEL = 1;
const PERICIA_COMBATE_POR_NIVEL = 2;
const PERICIA_SEM_TREINO_CADA = 2;

const itens = [
    {
        nome: 'Pasta do Caso 0417',
        tipo: 'Pessoal',
        raridade: 'lendario',
        icone: 'fa-folder-closed',
        destaque: true,
        descricao: 'O arquivo do caso que mudou a vida de Kira. Ele o mantém lacrado e nunca conta o que há dentro.'
    },
    {
        nome: 'Caderno de Campo',
        tipo: 'Equipamento',
        raridade: 'comum',
        icone: 'fa-book',
        destaque: false,
        descricao: 'Cheio de anotações de investigação, horários e desenhos de símbolos.'
    },
    {
        nome: 'Kit de Primeiros Socorros',
        tipo: 'Consumível',
        raridade: 'comum',
        icone: 'fa-kit-medical',
        destaque: false,
        descricao: 'Ajuda a recuperar PV depois de uma missão.'
    },
    {
        nome: 'Amuleto de Giz Ritual',
        tipo: 'Equipamento',
        raridade: 'raro',
        icone: 'fa-ring',
        destaque: false,
        descricao: 'Giz branco usado para traçar o círculo de proteção.'
    },
    {
        nome: 'Distintivo Aposentado',
        tipo: 'Pessoal',
        raridade: 'comum',
        icone: 'fa-id-card',
        destaque: false,
        descricao: 'O distintivo dos tempos de detetive, guardado na carteira como lembrança.'
    },
    {
        nome: 'Gravador de Fitas',
        tipo: 'Equipamento',
        raridade: 'raro',
        icone: 'fa-tape',
        destaque: false,
        descricao: 'Grava depoimentos de testemunhas e, às vezes, vozes que ninguém mais escuta.'
    }
];

const NOMES_RARIDADE = {
    comum: 'Comum',
    raro: 'Raro',
    lendario: 'Lendário'
};

const MOSTRAR_RELATORIO_NO_LOG = true;

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

document.addEventListener('DOMContentLoaded', () => {
    iniciarMenu();
    iniciarTema();
    iniciarSaudacao();
    iniciarHistoria();
    iniciarCondicao();
    iniciarPericias();
    iniciarXP();
    iniciarInventario();
    iniciarFormulario();
});

function iniciarMenu() {
    const botao = document.getElementById('btn-menu');
    const menu = document.getElementById('menu');
    const fundo = document.getElementById('fundo-menu');

    function mostrar(aberto) {
        menu.classList.toggle('aberto', aberto);
        botao.classList.toggle('ativo', aberto);
        botao.setAttribute('aria-expanded', String(aberto));
        document.body.classList.toggle('menu-aberto', aberto);
    }

    botao.addEventListener('click', () => {
        mostrar(!menu.classList.contains('aberto'));
    });

    fundo.addEventListener('click', () => mostrar(false));
    menu.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => mostrar(false));
    });
}

function iniciarTema() {
    const botao = document.getElementById('btn-tema');
    const corpo = document.body;

    let salvo = null;
    try {
        salvo = localStorage.getItem('tema');
    } catch {
    }

    if (salvo === 'claro') {
        corpo.classList.add('modo-claro');
    }

    function atualizarIcone() {
        const claro = corpo.classList.contains('modo-claro');
        botao.setAttribute('aria-label', claro ? 'Ativar modo noturno' : 'Ativar modo claro');
    }

    atualizarIcone();

    botao.addEventListener('click', () => {
        corpo.classList.toggle('modo-claro');
        const claro = corpo.classList.contains('modo-claro');

        try {
            localStorage.setItem('tema', claro ? 'claro' : 'noturno');
        } catch {
        }

        atualizarIcone();
    });
}

function iniciarSaudacao() {
    const paragrafo = document.getElementById('saudacao');
    const hora = new Date().getHours();

    if (hora < 12) {
        paragrafo.textContent = 'Bom dia, viajante.';
    } else if (hora < 18) {
        paragrafo.textContent = 'Boa tarde, viajante.';
    } else {
        paragrafo.textContent = 'Boa noite, guerreiro(a).';
    }
}

function iniciarHistoria() {
    const botao = document.getElementById('btn-historia');
    const extra = document.getElementById('historia-extra');

    botao.addEventListener('click', () => {
        const visivel = extra.classList.toggle('aberto');
        botao.textContent = visivel ? 'Ver menos ▴' : 'Ver história completa ▾';
        botao.setAttribute('aria-expanded', String(visivel));
    });
}

function desenharBarra(barra, texto, atual, max) {
    barra.style.width = `${(atual / max) * 100}%`;
    texto.textContent = `${atual} / ${max}`;
}

function desenharCondicao() {
    ATRIBUTOS_CONDICAO.forEach((a) => {
        desenharBarra(
            document.getElementById(a.barra),
            document.getElementById(a.texto),
            a.atual,
            a.max
        );
    });
}

function subirCondicao() {
    return ATRIBUTOS_CONDICAO.map((a) => {
        const ganho = Math.min(a.porNivel, a.limite - a.max);

        if (ganho <= 0) {
            return `${a.sigla} já está no limite`;
        }

        a.max += ganho;
        a.atual = Math.min(a.atual + ganho, a.max);
        return `+${ganho} ${a.sigla}`;
    }).join(', ');
}

function iniciarCondicao() {
    desenharCondicao();
}

function atualizarPericias(nivel) {
    const extra = nivel - 1;

    document.querySelectorAll('tr[data-pericia]').forEach((linha) => {
        let bonus = Number(linha.dataset.base);

        if (linha.hasAttribute('data-combate')) {
            bonus += PERICIA_COMBATE_POR_NIVEL * extra;
        }
        if (linha.classList.contains('treinada')) {
            bonus += PERICIA_TREINADA_POR_NIVEL * extra;
        } else {
            bonus += Math.floor(extra / PERICIA_SEM_TREINO_CADA);
        }

        linha.querySelector('.bonus').textContent = `+${bonus}`;
    });
}

function iniciarPericias() {
    atualizarPericias(1);
}

function iniciarXP() {
    const botao = document.getElementById('btn-xp');
    const barra = document.getElementById('barra-xp');
    const textoXP = document.getElementById('texto-xp');
    const textoNivel = document.getElementById('nivel');
    const textoTitulo = document.getElementById('titulo-nivel');
    const mensagem = document.getElementById('msg-xp');
    const painel = document.querySelector('.xp-painel');
    const acao = document.querySelector('.xp-acao');

    let xp = 0;
    let nivel = 1;

    function titulo() {
        return TITULOS_NIVEL[nivel - 1];
    }

    function atualizarBarra() {
        barra.style.width = `${(xp / META_XP) * 100}%`;
        textoXP.textContent = `${xp} / ${META_XP} XP`;
        textoNivel.textContent = nivel;
        textoTitulo.textContent = titulo();
    }

    function mostrarGanho() {
        const ganho = document.createElement('span');
        ganho.className = 'ganho-xp';
        ganho.textContent = `+${XP_POR_CLIQUE}`;
        ganho.setAttribute('aria-hidden', 'true');
        acao.append(ganho);
        ganho.addEventListener('animationend', () => ganho.remove());
    }

    function destacarNivel() {
        painel.classList.remove('subiu');
        void painel.offsetWidth;
        painel.classList.add('subiu');
    }

    botao.addEventListener('click', () => {
        xp += XP_POR_CLIQUE;
        mostrarGanho();

        if (xp >= META_XP) {
            nivel++;
            xp = 0;
            const ganhos = subirCondicao();
            desenharCondicao();
            atualizarPericias(nivel);
            destacarNivel();

            const pericias = `Perícias treinadas +${PERICIA_TREINADA_POR_NIVEL}, de combate +${PERICIA_COMBATE_POR_NIVEL}, as demais +1 a cada ${PERICIA_SEM_TREINO_CADA} níveis.`;

            if (nivel === NIVEL_MAXIMO) {
                xp = META_XP;
                botao.disabled = true;
                mensagem.textContent = `Nível máximo! Você agora é ${titulo()}. ${ganhos}. ${pericias}`;
            } else {
                mensagem.textContent = `Nível up! Agora você é ${titulo()} (nível ${nivel}). ${ganhos}. ${pericias}`;
            }
        } else {
            mensagem.textContent = `+${XP_POR_CLIQUE} XP. Faltam ${META_XP - xp} XP para o próximo nível.`;
        }

        atualizarBarra();
    });

    atualizarBarra();
}

function iniciarInventario() {
    const grade = document.getElementById('grade-itens');
    const contador = document.getElementById('contador-itens');
    const busca = document.getElementById('busca');
    const botoesRaridade = document.querySelectorAll('[data-raridade]');

    let raridade = 'todas';

    function normalizar(texto) {
        return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    }

    function mostrar() {
        const termo = normalizar(busca.value.trim());
        const lista = itens.filter((item) =>
            (raridade === 'todas' || item.raridade === raridade) &&
            normalizar(item.nome).includes(termo)
        );

        const fragmento = document.createDocumentFragment();
        lista.forEach((item) => fragmento.append(criarCard(item)));
        grade.replaceChildren(fragmento);
        contador.textContent = lista.length
            ? `Mostrando ${lista.length} de ${itens.length} itens.`
            : 'Nenhum item encontrado com esses filtros.';
    }

    function marcar(botoes, botao) {
        botoes.forEach((outro) => {
            outro.classList.toggle('ativo', outro === botao);
            outro.setAttribute('aria-pressed', String(outro === botao));
        });
    }

    botoesRaridade.forEach((botao) => {
        botao.addEventListener('click', () => {
            raridade = botao.dataset.raridade;
            marcar(botoesRaridade, botao);
            mostrar();
        });
    });

    busca.addEventListener('input', mostrar);

    mostrar();
}

function criarCard(item) {
    const card = document.createElement('article');
    card.className = item.destaque ? 'card destaque' : 'card';

    const titulo = document.createElement('h4');
    const icone = document.createElement('i');
    icone.className = `fa-solid ${item.icone}`;
    titulo.append(icone, ` ${item.nome}`);

    const raridade = document.createElement('p');
    raridade.className = `raridade ${item.raridade}`;
    raridade.textContent = NOMES_RARIDADE[item.raridade];

    const descricao = document.createElement('p');
    descricao.textContent = item.descricao;

    card.append(titulo, raridade, descricao);
    return card;
}

function iniciarFormulario() {
    const form = document.getElementById('form-guilda');
    const campoNome = document.getElementById('campo_nome');
    const campoEmail = document.getElementById('campo_email');
    const campoMensagem = document.getElementById('campo_mensagem');
    const aviso = document.getElementById('status-form');

    function checar(campo, idErro, valido, texto) {
        document.getElementById(idErro).textContent = valido ? '' : texto;
        campo.classList.toggle('campo-invalido', !valido);
        campo.setAttribute('aria-invalid', String(!valido));
        return valido;
    }

    form.addEventListener('submit', (evento) => {
        evento.preventDefault();

        const nomeOk = checar(campoNome, 'erro-nome', campoNome.value.trim() !== '', 'Informe o seu nome.');
        const emailOk = checar(campoEmail, 'erro-email', REGEX_EMAIL.test(campoEmail.value.trim()), 'Informe um e-mail válido, como nome@exemplo.com.');
        const mensagemOk = checar(campoMensagem, 'erro-mensagem', campoMensagem.value.trim().length >= 10, 'Descreva a ocorrência com pelo menos 10 caracteres.');

        if (!nomeOk || !emailOk || !mensagemOk) {
            aviso.textContent = 'Corrija os campos destacados antes de enviar.';
            aviso.style.color = 'var(--cor-sangue-claro)';
            return;
        }

        if (MOSTRAR_RELATORIO_NO_LOG) {
            console.log('Relatório enviado:', {
                nome: campoNome.value.trim(),
                email: campoEmail.value.trim(),
                mensagem: campoMensagem.value.trim()
            });
        }

        aviso.textContent = 'Relatório recebido pela Guilda. Obrigado!';
        aviso.style.color = 'var(--cor-esforco)';
        form.reset();
    });
}
