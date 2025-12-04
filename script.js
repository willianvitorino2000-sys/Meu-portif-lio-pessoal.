// =================================================================
// 1. DECLARAÇÃO DE VARIÁVEIS E DADOS
// =================================================================

// Links do menu
const links = document.querySelectorAll('nav a');

// Todas as seções da página
const secoes = document.querySelectorAll('section');

// Formulário de contato
const formulario = document.querySelector('#form-contato');

// Campos do formulário
const campoNome = document.getElementById('campo-nome');
const campoEmail = document.getElementById('campo_email');
const campoMensagem = document.getElementById('campo-mensagem');

// Container do portfólio
const secaoPortifolio = document.getElementById('portfolio-grid');

// Lista de projetos
const listaDeProjetos = [
  {
    titulo: "Frutikis: Jogo interativo com foco educacional sobre alimentação saudável",
    descricao: "Projeto inicial focado em Python + biblioteca PyCharm."
  }
];


// =================================================================
// 2. FUNÇÕES
// =================================================================

// Alterna a visibilidade das seções
function alternarSecao(event) {
  event.preventDefault();

  // Esconde todas
  secoes.forEach(secao => {
    secao.style.display = 'none';
  });

  // Mostra a seção correspondente
  const alvo = event.currentTarget.getAttribute('href');
  const secaoAtiva = document.querySelector(alvo);
  if (secaoAtiva) {
    secaoAtiva.style.display = 'block';
    secaoAtiva.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Validação do formulário
function validarFormulario(event) {
  event.preventDefault();

  if (!campoNome || campoNome.value.trim() === '') {
    alert("Por favor, preencha o campo Nome.");
    campoNome && campoNome.focus();
    return false;
  }

  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!campoEmail || !regexEmail.test(campoEmail.value.trim())) {
    alert("Por favor, insira um email válido.");
    campoEmail && campoEmail.focus();
    return false;
  }

  if (!campoMensagem || campoMensagem.value.trim() === '') {
    alert("Por favor, escreva sua mensagem.");
    campoMensagem && campoMensagem.focus();
    return false;
  }

  alert("Mensagem enviada com sucesso!");

  campoNome.value = '';
  campoEmail.value = '';
  campoMensagem.value = '';

  return true;
}

// Cria o HTML de um card de projeto
function criarCardProjeto(projeto) {
  return `
    <article class="projeto-card" role="article" aria-label="${escapeHtml(projeto.titulo)}">
      <h3>${escapeHtml(projeto.titulo)}</h3>
      <p>${escapeHtml(projeto.descricao)}</p>
    </article>
  `;
}

// Escapa caracteres especiais
function escapeHtml(text) {
  if (typeof text !== 'string') return '';
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Monta os cards do portfólio
function montarPortifolio() {
  if (!secaoPortifolio) return;
  secaoPortifolio.innerHTML = '';

  listaDeProjetos.forEach(projeto => {
    const html = criarCardProjeto(projeto);
    secaoPortifolio.insertAdjacentHTML('beforeend', html);
  });
}


// =================================================================
// 3. INICIALIZAÇÃO
// =================================================================

// Mostra a seção "Sobre" ao carregar
const secaoInicial = document.querySelector('#sobre');
if (secaoInicial) secaoInicial.style.display = 'block';

// Eventos do menu
links.forEach(link => link.addEventListener('click', alternarSecao));

// Evento do formulário
if (formulario) formulario.addEventListener('submit', validarFormulario);

// Renderiza o portfólio
montarPortifolio();
