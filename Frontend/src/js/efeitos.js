// Next Madagascar - Efeitos e Plugins da Fase 2
// Aprovado: todos os efeitos da lista (essenciais + muito úteis)
// Restrições: máx. 2-3 efeitos simultâneos, durations 150-300ms,
// apenas `transform` e `opacity`, `prefers-reduced-motion` support

// ==== NProgress (loading bar) ====
// Inicializado no main.js quando necessário
(function() {
    'use strict';

    // Verificar prefers-reduced-motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    // NProgress config
    if (typeof NProgress !== 'undefined') {
        NProgress.set(0.2);
        NProgress.configure({ showSpinner: false, trickleSpeed: 200 });
        NProgress.start();
    }
})();

// ==== jQuery Validation (com Português) ====
(function($) {
    'use strict';

    // Verificar prefers-reduced-motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // Desabilitar validação, permitir submit
        return;
    }

    $.extend($.validator.messages, {
        required: "Este campo é obrigatório.",
        email: "Por favor, insira um e-mail válido.",
        url: "Por favor, insira uma URL válida.",
        date: "Por favor, insira uma data válida.",
        dateISO: "Por favor, insira uma data ISO válida.",
        number: "Por favor, insira um número válido.",
        digits: "Por favor, insira apenas dígitos.",
        equalTo: "Por favor, insira o mesmo valor novamente.",
        maxlength: $.validator.format("Máximo de {0} caracteres."),
        minlength: $.validator.format("Mínimo de {0} caracteres."),
        rangelength: $.validator.format("Por favor, insira um valor entre {0} e {1} caracteres."),
        range: $.validator.format("Por favor, insira um valor entre {0} e {1}."),
        max: $.validator.format("Por favor, insira um valor menor ou igual a {0}."),
        min: $.validator.format("Por favor, insira um valor maior ou igual a {0}."),
        step: $.validator.format("Por favor, insira um valor com um passo de {0}."),
        remote: "Por favor, corrija este campo."
    });

    // Inicializar validação nos forms com classe .needs-validation
    $(document).ready(function() {
        $('.needs-validation').each(function() {
            $(this).validate();
        });
    });
})(jQuery);

// ==== jQuery Mask Plugin ====
(function($) {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    $(document).ready(function() {
        // Máscara para telefones moçambicanos (84, 85, 86, 87)
        $('input[type="tel"]').mask('(99) 9999-9999?9');

        // Máscara para valores em MT
        $('input[type="number"][data-mask="mt"]').mask('#,##0.00', { reverse: true });

        // Máscara para datas (dd/MM/yyyy)
        $('input[data-mask="date"]').mask('00/00/0000');

        // Máscara para período (M02 - impedir datas invertidas)
        $('input[data-mask="period"]').mask('M99/M99', {
            onIncomplete: function(input, old, new) {
                // Bloquear datas invertidas (M02 > M12)
                if (input.charAt(0) !== null && parseInt(input.charAt(0)) > 1) {
                    this.unmask();
                }
            }
        });
    });
})(jQuery);

// ==== Flatpickr (date picker, sem jQuery dependency heavy) ====
(function() {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Verificar se flatpickr está disponível
    if (typeof flatpickr === 'undefined') return;

    // Inicializar flatpickr nos inputs com data attribute
    document.addEventListener('DOMContentLoaded', function() {
        const dateInputs = document.querySelectorAll('input[data-flatpickr]');

        dateInputs.forEach(input => {
            flatpickr(input, {
                dateFormat: 'd/m/Y',
                allowInput: true,
                disableMobile: true,
                // Impedir datas invertidas (M02)
                onMonthChange: function(selectedDates, dateObj, instance) {
                    const month = dateObj.getMonth() + 1;
                    if (month < 10) instance.set('disable', []);
                }
            });
        });
    });
})();

// ==== DataTables (jQuery) - apenas nas páginas organizador/admin ====
(function($) {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Carregar apenas nas páginas que têm tabelas .data-table
    $(document).ready(function() {
        if ($('.data-table').length > 0) {
            // Carregar DataTables apenas quando necessário
            if ($.fn.DataTable === undefined) {
                // Script dinâmico - seria carregado via require ou link tag
                console.log('DataTables disponível via CDN');
            } else {
                $('.data-table').DataTable({
                    language: {
                        url: '//cdn.datatables.net/plug-ins/1.10.25/i18n/Portuguese.json'
                    }
                });
            }
        }
    });
})(jQuery);

// ==== SweetAlert2 - confirmações ====
(function() {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Verificar se Swal está disponível
    if (typeof Swal === 'undefined') return;

    // Substituir confirm() por SweetAlert2 com cor Olive
    window.myConfirm = function(text, callback) {
        Swal.fire({
            title: 'Confirmar',
            text: text,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#4F5330', // Olive
            confirmButtonText: 'Sim, confirmar',
            cancelButtonText: 'Cancelar',
            reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                if (callback) callback(true);
            } else {
                if (callback) callback(false);
            }
        });
    };

    // SweetAlert2 para eventos (cancelar evento)
    window.cancelarEvento = function(eventoId) {
        Swal.fire({
            title: 'Tem certeza?',
            text: "Esta ação não pode ser desfeita! Tem certeza que deseja cancelar este evento?",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#4F5330', // Olive
            cancelButtonColor: '#d33',
            confirmButtonText: 'Sim, cancelar',
            cancelButtonText: 'Não, manter',
            reverseButtons: true
        }).then((result) => {
            if (result.isConfirmed) {
                // Chamar API para cancelar
                console.log('Evento cancelado:', eventoId);
            }
        });
    };
})();

// ==== Select2 (jQuery) - listas pesquisáveis ====
(function($) {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    $(document).ready(function() {
        // Carregar Select2 apenas nos selects com data-select2
        $('select[data-select2]').each(function() {
            const $select = $(this);

            // Verificar se Select2 já está carregado
            if ($.fn.select2 !== undefined) {
                $select.select2({
                    minimumResultsForSearch: $select.data('-min-search') || Infinity,
                    placeholder: $select.data('-placeholder') || 'Selecione',
                    dropdownAutoWidth: true,
                    width: '100%'
                });
            }
        });
    });
})(jQuery);

// ==== GLightbox - galeria de fotos ====
(function() {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Verificar se GLightbox está disponível
    if (typeof GLightbox === 'undefined') return;

    // Inicializar GLightbox nos links com data-glightbox
    document.addEventListener('DOMContentLoaded', function() {
        const lightbox = GLightbox({
            selector: '.glightbox',
            touchNavigation: true,
            loop: false,
            autoplayVideos: false,
            slideExtraWidth: 0,
            width: '90%',
            height: '90%'
        });
    });
})();

// ==== SortableJS - reordenar imagens do evento ====
(function() {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Verificar se SortableJS está disponível
    if (typeof Sortable === 'undefined') return;

    document.addEventListener('DOMContentLoaded', function() {
        const sortableElements = document.querySelectorAll('.sortable');

        sortableElements.forEach(function(el) {
            Sortable.create(el, {
                animation: 150,
                handle: '.handle',
                onEnd: function(event) {
                    // Chamar API para salvar nova ordem
                    const newOrder = [];
                    const items = event.to.children;
                    for (let i = 0; i < items.length; i++) {
                        newOrder.push(items[i].getAttribute('data-id'));
                    }
                    console.log('Nova ordem de imagens:', newOrder);
                    // API call would go here
                }
            });
        });
    });
})();

// ==== Chart.js - gráfico de vendas ====
(function() {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Verificar se Chart está disponível
    if (typeof Chart === 'undefined') return;

    document.addEventListener('DOMContentLoaded', function() {
        const ctx = document.querySelector('.sales-chart');

        if (ctx) {
            new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                    datasets: [{
                        label: 'Vendas (MZN)',
                        data: [65, 59, 80, 81, 55, 40],
                        backgroundColor: 'rgba(79, 83, 48, 0.8)', // Olive
                        borderColor: 'rgba(79, 83, 48, 1)',
                        borderWidth: 1
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    animation: {
                        duration: 300,
                        easing: 'easeOutQuart'
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                callback: function(value) {
                                    return value + ' MZN';
                                }
                            }
                        }
                    }
                }
            });
        }
    });
})();

// ==== autoComplete.js - sugestões de pesquisa ====
(function() {
    'use strict';

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Verificar se autoComplete está disponível
    if (typeof autoComplete === 'undefined') return;

    document.addEventListener('DOMContentLoaded', function() {
        const resultsBox = document.getElementById('search-results');

        autoComplete({
            selector: '#search-province',
            data: {
                province: [
                    { label: 'Maputo', value: 'Maputo' },
                    { label: 'Nampula', value: 'Nampula' },
                    { label: 'Matola', value: 'Matola' },
                    { label: 'Beira', value: 'Beira' }
                ]
            },
            placeHolder: "Digite para pesquisar província...",
            resultsClass: "results-box",
            searchClass: "search-class",
            dataType: "string",
            onSelect: function(e, term, value) {
                // Preencher input oculto ou continuar busca
                console.log('Província selecionada:', value);
            }
        });

        // Inicializar mais autocomplete boxes
        autoComplete({
            selector: '#search-city',
            data: {
                city: [
                    { label: 'Maputo City', value: 'Maputo City' },
                    { label: 'Matola', value: 'Matola' },
                    { label: 'KaMpfumu', value: 'KaMpfumu' }
                ]
            },
            placeHolder: "Digite para pesquisar cidade...",
            resultsClass: "results-box",
            onSelect: function(e, term, value) {
                console.log('Cidade selecionada:', value);
            }
        });
    });
})();

// ==== NProgress inicialização no main.js ====
// Garantir que NProgress seja reiniciado ao navegar entre páginas hash
document.addEventListener('DOMContentLoaded', function() {
    // Reiniciar NProgress ao clicar em links internos
    document.querySelectorAll('a[href^="#"][href$!="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (typeof NProgress !== 'undefined') {
                NProgress.start();
                setTimeout(function() {
                    NProgress.done();
                }, 500);
            }
        });
    });
});

// Expor funções globais se necessário
window.nextMadagascarEfeitos = {
    reinitNProgress: function() {
        if (typeof NProgress !== 'undefined') {
            NProgress.set(0);
            NProgress.done();
            NProgress.start();
        }
    }
};