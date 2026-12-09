// Main JavaScript - Next Madagascar Platform
// Dados em memória para primeira fase (sem backend)

// Estrutura centralizada de dados
const database = {
  "utilizadores": [],
  "perfis": [],
  "eventos": [
    {
      "id": "9609e891-9ed5-4563-a347-7048a2e7eafa",
      "titulo": "Festival Internacional de Música",
      "descricao": "Festival que reúne artistas nacionais e internacionais com apresentações ao vivo, workshops e networking.",
      "categoria": "Música",
      "dataInicio": "2024-12-15",
      "dataFim": "2024-12-17",
      "horaInicio": "20:00",
      "horaFim": "23:00",
      "localizacao": "Maputo, Mozambique",
      "imagens": [
        "festival1.jpg",
        "festival2.jpg",
        "festival3.jpg"
      ],
      "preco": 500,
      "lotes": [
        {
          "nome": "Lote Inicial",
          "tipo": "Inteira",
          "preco": 500,
          "quantidade": 100,
          "disponibilidade": 100,
          "prazoVenda": "2024-12-10"
        },
        {
          "nome": "Lote Final",
          "tipo": "Inteira",
          "preco": 700,
          "quantidade": 50,
          "disponibilidade": 50,
          "prazoVenda": "2024-12-15"
        }
      ],
      "inscricoes": {
        "total": 0,
        "disponivel": 0,
        "valor": 0
      },
      "criadoEm": "2026-12-09T11:50:44.100Z",
      "atualizadoEm": "2026-12-09T11:50:44.150Z"
    },
    {
      "id": "7f8322fe-9612-469a-a221-babc809f5ffb",
      "titulo": "Workshop de Design UX",
      "descricao": "Workshop prático de design de experiência do usuário com metodologias modernas.",
      "categoria": "Formação",
      "dataInicio": "2024-12-20",
      "dataFim": "2024-12-20",
      "horaInicio": "09:00",
      "horaFim": "18:00",
      "localizacao": "Matola, Mozambique",
      "imagens": [
        "workshop1.jpg"
      ],
      "preco": 0,
      "lotes": [
        {
          "nome": "Vagas Limitadas",
          "tipo": "Inteira",
          "preco": 0,
          "quantidade": 30,
          "disponibilidade": 30,
          "prazoVenda": "2024-12-18"
        }
      ],
      "inscricoes": {
        "total": 0,
        "disponivel": 0,
        "valor": 0
      },
      "criadoEm": "2026-12-09T11:50:44.185Z",
      "atualizadoEm": "2026-12-09T11:50:44.185Z"
    },
    {
      "id": "0e85d6e3-15c5-44f9-aa0f-67dbc4b8cb1c",
      "titulo": "Copa Moçâmbia de Futebol",
      "descricao": "Torneo de futebol entre equipes locais com transmissão ao vivo e área de alimentação.",
      "categoria": "Desporto",
      "dataInicio": "2024-12-25",
      "dataFim": "2024-12-25",
      "horaInicio": "14:00",
      "horaFim": "18:00",
      "localizacao": "Estádio do Maxaquene, Maputo",
      "imagens": [
        "futebol1.jpg",
        "futebol2.jpg"
      ],
      "preco": 100,
      "lotes": [
        {
          "nome": "Lote Único",
          "tipo": "Inteira",
          "preco": 100,
          "quantidade": 200,
          "disponibilidade": 200,
          "prazoVenda": "2024-12-20"
        }
      ],
      "inscricoes": {
        "total": 0,
        "disponivel": 0,
        "valor": 0
      },
      "criadoEm": "2026-12-09T11:50:44.185Z",
      "atualizadoEm": "2026-12-09T11:50:44.185Z"
    },
    {
      "id": "d9943ed9-15f9-42fa-899d-14bd66d86c19",
      "titulo": "Feira de Artesanato Moçambicano",
      "descricao": "Mostra e venda de artesanato tradicional moçambicano com artistas locais.",
      "categoria": "Cultura",
      "dataInicio": "2024-12-28",
      "dataFim": "2024-12-30",
      "horaInicio": "10:00",
      "horaFim": "18:00",
      "localizacao": "Parque da Costa do Sol, Maputo",
      "imagens": [
        "feira1.jpg",
        "feira2.jpg",
        "feira3.jpg"
      ],
      "preco": 0,
      "lotes": [
        {
          "nome": "Entrada Gratuita",
          "tipo": "Inteira",
          "preco": 0,
          "quantidade": 500,
          "disponibilidade": 500,
          "prazoVenda": "2024-12-27"
        }
      ],
      "inscricoes": {
        "total": 0,
        "disponivel": 0,
        "valor": 0
      },
      "criadoEm": "2026-12-09T11:50:44.185Z",
      "atualizadoEm": "2026-12-09T11:50:44.185Z"
    },
    {
      "id": "8ca84b6b-ca87-4e82-8ad4-499a11f2b51e",
      "titulo": "Encontro de Empreendedores",
      "descricao": "Networking e conferências sobre empreendedorismo em Moçambique com palestrantes convidadas.",
      "categoria": "Formação",
      "dataInicio": "2025-01-10",
      "dataFim": "2025-01-11",
      "horaInicio": "09:00",
      "horaFim": "17:00",
      "localizacao": "Centro de Convenções, Maputo",
      "imagens": [
        "empreendedor1.jpg",
        "empreendedor2.jpg"
      ],
      "preco": 250,
      "lotes": [
        {
          "nome": "Lote Early",
          "tipo": "Inteira",
          "preco": 250,
          "quantidade": 80,
          "disponibilidade": 80,
          "prazoVenda": "2024-12-20"
        },
        {
          "nome": "Lote Normal",
          "tipo": "Inteira",
          "preco": 350,
          "quantidade": 100,
          "disponibilidade": 100,
          "prazoVenda": "2025-01-05"
        }
      ],
      "inscricoes": {
        "total": 0,
        "disponivel": 0,
        "valor": 0
      },
      "criadoEm": "2026-12-09T11:50:44.185Z",
      "atualizadoEm": "2026-12-09T11:50:44.185Z"
    }
  ],
  "categorias": [],
  "localizacoes": [],
  "favoritos": [],
  "inscricoes": [],
  "itensInscricao": [],
  "pagamentos": [],
  "notificacoes": [],
  "logs": [
    {
      "id": "cf467d76-40f4-45ed-9cbc-65fd6388961c",
      "acao": "criar",
      "modulo": "evento",
      "registroId": "9609e891-9ed5-4563-a347-7048a2e7eafa",
      "timestamp": "2026-12-09T11:50:44.150Z"
    },
    {
      "id": "baeb8f19-a376-4ce9-9fb0-66f28122d26a",
      "acao": "criar",
      "modulo": "evento",
      "registroId": "7f8322fe-9612-469a-a221-babc809f5ffb",
      "timestamp": "2026-12-09T11:50:44.185Z"
    },
    {
      "id": "ff1ea1c8-f0ef-41e9-b660-f6a01f31b468",
      "acao": "criar",
      "modulo": "evento",
      "registroId": "0e85d6e3-15c5-44f9-aa0f-67dbc4b8cb1c",
      "timestamp": "2026-12-09T11:50:44.185Z"
    },
    {
      "id": "a6c75917-7cb4-465c-b66e-fc983f5b0b49",
      "acao": "criar",
      "modulo": "evento",
      "registroId": "d9943ed9-15f9-42fa-899d-14bd66d86c19",
      "timestamp": "2026-12-09T11:50:44.185Z"
    },
    {
      "id": "c73adf0f-b537-45f6-b650-5b8d2b315d4f",
      "acao": "criar",
      "modulo": "evento",
      "registroId": "8ca84b6b-ca87-4e82-8ad4-499a11f2b51e",
      "timestamp": "2026-12-09T11:50:44.185Z"
    }
  ]
};

// Utilitários
function uuidv4() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/c => {
        const r = Math.random() * 16 | 0;
        const v = (c === 'x') ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

// Operações sobre arrays - Criar evento
function criarEvento(dados) {
    const evento = {
        id: uuidv4(),
        titulo: dados.titulo,
        descricao: dados.descricao,
        categoria: dados.categoria,
        dataInicio: dados.dataInicio,
        dataFim: dados.dataFim,
        horaInicio: dados.horaInicio,
        horaFim: dados.horaFim,
        localizacao: dados.localizacao,
        imagens: dados.imagens || [],
        preco: dados.preco,
        lotes: dados.lotes || [],
        inscricoes: {
            total: 0,
            disponivel: 0,
            valor: 0
        },
        criadoEm: new Date(),
        atualizadoEm: new Date()
    };

    database.evento.push(evento);
    registarLog('criar', 'evento', evento.id);
    return evento;
}

// Operações sobre arrays - Editar evento
function editarEvento(id, dadosAtualizados) {
    const indice = database.evento.findIndex(e => e.id === id);
    if (indice === -1) throw new Error('Evento não encontrado');

    const eventoAtualizado = {
        ...database.evento[indice],
        ...dadosAtualizados,
        atualizadoEm: new Date()
    };

    database.evento[indice] = eventoAtualizado;
    registarLog('editar', 'evento', eventoAtualizado.id);
    return eventoAtualizado;
}

// Operações sobre arrays - Cancelar evento
function cancelarEvento(id) {
    const indice = database.evento.findIndex(e => e.id === id);
    if (indice === -1) throw new Error('Evento não encontrado');

    const evento = { ...database.evento[indice] };
    evento.status = 'cancelado';
    evento.atualizadoEm = new Date();

    database.evento[indice] = evento;
    registarLog('cancelar', 'evento', evento.id);
    return evento;
}

// Favoritos - Guardar
function guardarFavorito(eventoId, usuarioId) {
    const evento = database.evento.find(e => e.id === eventoId);
    if (!evento) throw new Error('Evento não encontrado');

    const jaFavorito = database.favoritos.some(f => f.eventoId === eventoId && f.usuarioId === usuarioId);
    if (jaFavorito) return false;

    database.favoritos.push({
        id: uuidv4(),
        eventoId,
        usuarioId,
        criadoEm: new Date()
    });

    registarLog('guardar_favorito', 'evento', eventoId);
    return true;
}

// Favoritos - Remover
function removerFavorito(eventoId, usuarioId) {
    const indice = database.favoritos.findIndex(f => f.eventoId === eventoId && f.usuarioId === usuarioId);
    if (indice === -1) return false;

    database.favoritos.splice(indice, 1);
    registarLog('remover_favorito', 'evento', eventoId);
    return true;
}

// Inscrições - Criar
function criarInscricao(eventoId, usuarioId, dados) {
    const evento = database.evento.find(e => e.id === eventoId);
    if (!evento) throw new Error('Evento não encontrado');

    // Verificar disponibilidade
    if (evento.inscricoes.disponivel <= 0) {
        throw new Error('Sem disponibilidade para inscrição');
    }

    const inscricao = {
        id: uuidv4(),
        eventoId,
        usuarioId,
        lote: dados.lote,
        tipoBilhete: dados.tipoBilhete,
        preco: dados.preco,
        criadoEm: new Date()
    };

    database.inscricoes.push(inscricao);
    atualizarDisponibilidade(eventoId, -1);
    registarLog('criar_inscricao', 'evento', eventoId);
    return inscricao;
}

// Atualizar disponibilidade
function atualizarDisponibilidade(eventoId, delta) {
    const evento = database.evento.find(e => e.id === eventoId);
    if (!evento) return;

    evento.inscricoes.disponivel += delta;
    evento.atualizadoEm = new Date();
}

// Simular pagamento
function simularPagamento(inscricaoId, resultado) {
    const indice = database.inscricoes.findIndex(i => i.id === inscricaoId);
    if (indice === -1) return false;

    database.inscricoes[indice].statusPagamento = resultado;
    database.pagamentos.push({
        id: uuidv4(),
        inscricaoId,
        resultado,
        data: new Date()
    });

    if (resultado === 'aprovado') {
        const inscricao = database.inscricoes[indice];
        evento.inscricoes.disponivel -= 1; // Simplificado
    }

    registarLog('simular_pagamento', 'inscricao', inscricaoId);
    return true;
}

// Notificações
function criarNotificacao(tipo, mensagem, dados) {
    const notificacao = {
        id: uuidv4(),
        tipo, // 'novo_evento', 'inscricao_confirmada', 'pagamento_recebido', etc.
        mensagem,
        lida: false,
        criadoEm: new Date(),
        ...dados
    };

    database.notificacoes.push(notificacao);
    return notificacao;
}

// Registrar log
function registarLog(acao, modulo, idRegistro) {
    database.logs.push({
        id: uuidv4(),
        acao,
        modulo,
        registroId: idRegistro,
        timestamp: new Date().toISOString()
    });

    // Manter logs gerenciados (últimos 100)
    if (database.logs.length > 100) {
        database.logs = database.logs.slice(-100);
    }
}

// Exportar para uso global (se necessário)
window.nextMadagascar = {
    database,
    criarEvento,
    editarEvento,
    cancelarEvento,
    guardarFavorito,
    removerFavorito,
    criarInscricao,
    simularPagamento,
    criarNotificacao
};

// Inicialização quando DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    console.log('Next Madagascar - Frontend inicializado');
    console.log('Dados em memória carregados:', Object.keys(database).length, 'categorias');

    // Inicializar NProgress (loading bar)
    if (typeof NProgress !== 'undefined') {
        NProgress.set(0.2);
        NProgress.start();
    }

    // Inicializar efeitos da Fase 2
    window.nextMadagascarEfeitos.reinitNProgress();

    // Verificar prefers-reduced-motion e desabilitar efeitos pesados se necessário
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReducedMotion.matches) {
        // Desabilitar animações e efeitos pesados
        document.body.classList.add('reduced-motion');
    }

    // Event listener para mudanças na preferência
    prefersReducedMotion.addListener(media => {
        if (media.matches) {
            document.body.classList.add('reduced-motion');
        } else {
            document.body.classList.remove('reduced-motion');
        }
    });

    // ==== Inicializar Swiper (apenas se não houver reduced-motion) ====
    if (!prefersReducedMotion.matches) {
        // Inicializar Swiper apenas quando o DOM estiver pronto e os elementos existirem
        setTimeout(() => {
            // Swiper para coleções horizontais (se existir o elemento .collections-swiper)
            const collectionsSwiper = document.querySelector('.collections-swiper');
            if (collectionsSwiper && typeof Swiper !== 'undefined') {
                new Swiper('.collections-swiper', {
                    loop: true,
                    spaceBetween: 16,
                    slidesPerView: 'auto',
                    centerSlides: true,
                    effect: 'coverflow',
                    coverflow: {
                        rotate: 50,
                        stretch: 0,
                        depth: 100,
                        modifier: 1,
                        slideShadows: false,
                    },
                    navigation: {
                        nextEl: '.swiper-button-next',
                        prevEl: '.swiper-button-prev',
                    },
                    grabCursor: true,
                });
            }

            // Swiper para banner (se existir o elemento .banner-swiper)
            const bannerSwiper = document.querySelector('.banner-swiper');
            if (bannerSwiper && typeof Swiper !== 'undefined') {
                new Swiper('.banner-swiper', {
                    loop: true,
                    effect: 'fade',
                    autoplay: {
                        delay: 5000,
                        disableOnInteraction: false,
                    },
                    speed: 600,
                });
            }
        }, 500);
    }
});

    // ==== Swiper (carrossel banner e coleções) ====
    // Apenas inicializar se não houver prefers-reduced-motion
    if (!prefersReducedMotion.matches) {
        // Swiper para banner do hero
        const bannerSwiper = new Swiper('.banner-swiper', {
            // Loop
            loop: true,
            // Efeitos
            effect: 'fade',
            // Navegação
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            // Auto play
            autoplay: {
                delay: 5000,
                disableOnInteraction: false,
            },
            // Velocidade
            speed: 600,
        });

        // Swiper para coleções horizontais
        const collectionsSwiper = new Swiper('.collections-swiper', {
            // Loop
            loop: true,
            // Espaço entre elementos
            spaceBetween: 16,
            // Slides por viewport
            slidesPerView: 'auto',
            // Centrar slides
            centerSlides: true,
            // Efeito coverflow
            effect: 'coverflow',
            // Coverflow parameters
            coverflow: {
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false,
            },
            // Navegação
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            // Rolagem
            grabCursor: true,
        });
    }

    // ==== AOS (Animações on Scroll) ====
    // Apenas inicializar se não houver prefers-reduced-motion
    if (!prefersReducedMotion.matches) {
        // Verificar se AOS está disponível
        if (typeof AOS !== 'undefined') {
            AOS.init({
                duration: 400,
                once: true,
                easing: 'ease-out-quart',
            });
        }
    }

    // ==== Inicializar efeitos existentes ====
    // NProgress
    if (typeof NProgress !== 'undefined') {
        NProgress.set(0.2);
        NProgress.start();
    }

    // Efeitos da Fase 2
    window.nextMadagascarEfeitos.reinitNProgress();

    // Menu que muda ao fazer scroll
    const navbar = document.querySelector('.navbar-next');
    if (navbar) {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll > 100) {
                navbar.classList.add('navbar-scrolled');
            } else {
                navbar.classList.remove('navbar-scrolled');
            }
            
            lastScroll = currentScroll;
        });
    }

    // Indicador deslizante
    const indicador = document.querySelector('.indicador-deslizante');
    if (indicador) {
        const atualizarIndicador = (elementoAtivo) => {
            const rect = elementoAtivo.getBoundingClientRect();
            indicador.style.left = rect.left + rect.width / 2 - 10 + 'px';
        };
        
        const primeiroItem = document.querySelector('.nav-link-next');
        if (primeiroItem) {
            atualizarIndicador(primeiroItem);
        }
        
        document.querySelectorAll('.nav-link-next').forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(() => {
                    atualizarIndicador(link);
                }, 100);
            });
        });
    }

    // Cartões em cascata ao fazer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('card-entrada');
                }, index * 100);
                cardObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card-event').forEach(card => {
        cardObserver.observe(card);
    });

    // Entrada do texto do banner
    const bannerTexto = document.querySelector('.hero-content');
    if (bannerTexto) {
        bannerTexto.style.animation = 'banner-texto 0.8s ease-out forwards';
    }
});