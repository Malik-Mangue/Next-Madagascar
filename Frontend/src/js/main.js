// Main JavaScript - Next Madagascar Platform
// Dados em memória para primeira fase (sem backend)

// Estrutura centralizada de dados
const database = {
    utilizadores: [],
    perfis: [],
    eventos: [],
    categorias: [],
    localizacoes: [],
    favoritos: [],
    inscricoes: [],
    itensInscricao: [],
    pagamentos: [],
    notificacoes: [],
    logs: []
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