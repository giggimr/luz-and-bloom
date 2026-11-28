/**
 * ==============================================================================
 * PROYECTO: Luz & Bloom - Sitio Web Artesanal de Bienestar
 * ASIGNATURA: Diseño Web - Evaluación N.º 3
 * INSTITUCIÓN: Instituto Profesional IPLACEX
 * DOCENTE: Carolina Tapia Bahamonde
 * INTEGRANTES:
 *   - Cristóbal Alvarado
 *   - Milca Muñoz
 *   - Juan Zúñiga
 * FECHA: 23 de noviembre de 2026
 * 
 * CRÉDITOS Y ATRIBUCIÓN DE PLANTILLA BASE:
 *   Plantilla: Assan Beauty Spa Template (v3.8)
 *   Autor original: design_mylife (mylifedesign143@gmail.com)
 *   Uso: Licencia estándar para proyectos educativos y profesionales.
 *   El presente script (luzbloom.js) es un desarrollo propio del equipo de
 *   estudiantes para dotar al proyecto de interactividad JavaScript personalizada,
 *   incluyendo filtrado dinámico del catálogo y validación integral de formularios.
 * ==============================================================================
 */

(function ($) {
    'use strict';

    $(document).ready(function () {
        console.log('[Luz & Bloom] Inicializando scripts interactivos de la Evaluación N.° 3...');

        /* ==========================================================================
           1. FILTRADO INTERACTIVO DEL CATÁLOGO DE PRODUCTOS
           ========================================================================== */
        var $filtros = $('.filtro-btn');
        var $productos = $('#listaProductos .producto');
        var $contador = $('#contadorProductos');
        var totalProductos = $productos.length;

        $filtros.on('click', function (e) {
            e.preventDefault();
            var $btn = $(this);
            var categoriaSeleccionada = $btn.data('filtro');

            // Actualizar botones de filtro y estados ARIA
            $filtros.removeClass('active').attr('aria-pressed', 'false');
            $btn.addClass('active').attr('aria-pressed', 'true');

            var visibles = 0;

            if (categoriaSeleccionada === 'todos') {
                $productos.each(function () {
                    var $card = $(this);
                    $card.stop(true, true).fadeIn(300);
                    visibles++;
                });
            } else {
                $productos.each(function () {
                    var $card = $(this);
                    var catProducto = $card.data('categoria');

                    if (catProducto === categoriaSeleccionada) {
                        $card.stop(true, true).fadeIn(300);
                        visibles++;
                    } else {
                        $card.stop(true, true).fadeOut(200);
                    }
                });
            }

            // Actualizar el contador de resultados para el usuario
            if ($contador.length) {
                var textoCategoria = $btn.text().replace(/[0-9]/g, '').trim();
                $contador.html('Mostrando <strong>' + visibles + '</strong> de <strong>' + totalProductos + '</strong> productos (' + textoCategoria + ')');
            }
        });

        /* ==========================================================================
           2. VALIDACIÓN INTERACTIVA DEL FORMULARIO DE CONTACTO
           ========================================================================== */
        var $form = $('#formContacto');
        var $nombre = $('#nombre');
        var $email = $('#email');
        var $mensaje = $('#mensaje');
        var $alerta = $('#formEstadoAlerta');

        // Reglas de validación
        function validarNombre(val) {
            var limpio = $.trim(val);
            // Mínimo 3 caracteres, admite letras con tildes y espacios
            return limpio.length >= 3 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(limpio);
        }

        function validarEmail(val) {
            var limpio = $.trim(val);
            // Formato estándar de correo electrónico
            var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            return regex.test(limpio);
        }

        function validarMensaje(val) {
            var limpio = $.trim(val);
            return limpio.length >= 10;
        }

        function aplicarEstado($campo, esValido) {
            if (esValido) {
                $campo.removeClass('is-invalid').addClass('is-valid');
            } else {
                $campo.removeClass('is-valid').addClass('is-invalid');
            }
        }

        // Validación en tiempo real al perder el foco o escribir
        $nombre.on('input blur', function () {
            if ($nombre.val().length > 0 || $nombre.hasClass('is-invalid')) {
                aplicarEstado($nombre, validarNombre($nombre.val()));
            }
        });

        $email.on('input blur', function () {
            if ($email.val().length > 0 || $email.hasClass('is-invalid')) {
                aplicarEstado($email, validarEmail($email.val()));
            }
        });

        $mensaje.on('input blur', function () {
            if ($mensaje.val().length > 0 || $mensaje.hasClass('is-invalid')) {
                aplicarEstado($mensaje, validarMensaje($mensaje.val()));
            }
        });

        // Manejo del envío del formulario
        $form.on('submit', function (e) {
            var nombreOk = validarNombre($nombre.val());
            var emailOk = validarEmail($email.val());
            var mensajeOk = validarMensaje($mensaje.val());

            aplicarEstado($nombre, nombreOk);
            aplicarEstado($email, emailOk);
            aplicarEstado($mensaje, mensajeOk);

            if (!nombreOk || !emailOk || !mensajeOk) {
                e.preventDefault();

                // Mostrar mensaje de error
                $alerta
                    .removeClass('d-none alert-success')
                    .addClass('alert alert-danger')
                    .html('<strong>Atención:</strong> Por favor completa correctamente todos los campos obligatorios indicados en rojo.')
                    .hide()
                    .fadeIn(300);

                // Foco en el primer campo inválido
                if (!nombreOk) {
                    $nombre.focus();
                } else if (!emailOk) {
                    $email.focus();
                } else {
                    $mensaje.focus();
                }
                return false;
            }

            // Si es válido, dar confirmación visual
            $alerta
                .removeClass('d-none alert-danger')
                .addClass('alert alert-success')
                .html('<strong>¡Consulta preparada con éxito!</strong> Abriendo tu cliente de correo para enviar a <code>contacto@luzandbloom.cl</code>...')
                .hide()
                .fadeIn(300);

            console.log('[Luz & Bloom] Formulario validado con éxito. Enviando consulta de: ' + $nombre.val());
            return true;
        });

        /* ==========================================================================
           3. AMPLIACIÓN DE TARJETAS: MISIÓN, VISIÓN Y MATERIAS PRIMAS
           ========================================================================== */

        // Agregar una lupa a cada tarjeta sin modificar su contenido original.
        $('.mv-card').each(function () {
            var $card = $(this);

            if ($card.find('.mv-card-zoom').length) {
                return;
            }

            var $zoom = $('<button>', {
                type: 'button',
                class: 'mv-card-zoom',
                'aria-label': 'Ampliar ' + $card.find('h3').first().text(),
                'aria-haspopup': 'dialog'
            });

            $zoom.html(
                '<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true" focusable="false">' +
                '<circle cx="10.8" cy="10.8" r="6.8" fill="none" stroke="currentColor" stroke-width="2"/>' +
                '<path d="M16 16l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>' +
                '</svg>'
            );

            $card.append($zoom);
        });

        // Crear una sola ventana reutilizable para las cuatro tarjetas.
        var $modal = $('<div>', {
            class: 'mv-modal-overlay',
            role: 'presentation'
        });

        var $panel = $('<div>', {
            class: 'mv-modal-panel',
            role: 'dialog',
            'aria-modal': 'true',
            'aria-label': 'Información ampliada'
        });

        var $close = $('<button>', {
            type: 'button',
            class: 'mv-modal-close',
            'aria-label': 'Cerrar ventana'
        }).html('&times;');

        var $body = $('<div>', { class: 'mv-modal-body' });

        $panel.append($close, $body);
        $modal.append($panel);
        $('body').append($modal);

        var $lastZoom = null;

        function cerrarModal() {
            $modal.removeClass('is-open');
            $('body').removeClass('mv-modal-open');
            $body.empty();

            if ($lastZoom && $lastZoom.length) {
                $lastZoom.trigger('focus');
            }
        }

        // Abrir la tarjeta seleccionada dentro de la ventana ampliada.
        $('.mv-card').on('click', '.mv-card-zoom', function () {
            $lastZoom = $(this);
            var $original = $(this).closest('.mv-card');
            var $contenido = $original.clone();

            // La copia no necesita otra lupa.
            $contenido.find('.mv-card-zoom').remove();

            $body.empty().append($contenido);
            $panel.attr('aria-label', 'Información ampliada: ' + $original.find('h3').first().text());

            $modal.addClass('is-open');
            $('body').addClass('mv-modal-open');
            $close.trigger('focus');
        });

        // Cerrar con el botón, al pulsar fuera o con Escape.
        $close.on('click', cerrarModal);

        $modal.on('click', function (e) {
            if (e.target === this) {
                cerrarModal();
            }
        });

        $(document).on('keydown.mvModal', function (e) {
            if (e.key === 'Escape' && $modal.hasClass('is-open')) {
                cerrarModal();
            }
        });


        /* ==========================================================================
           4. ACCESIBILIDAD: TAMAÑO DE TEXTO Y BOTÓN VOLVER ARRIBA
           ========================================================================== */

        // Controles para ajustar el tamaño del texto.
        var escalaTexto = 1;
        var $controlesTexto = $('<div>', {
            class: 'lb-text-controls',
            role: 'group',
            'aria-label': 'Ajustar tamaño del texto'
        });

        var $textoMenos = $('<button>', {
            type: 'button',
            class: 'lb-text-btn',
            'aria-label': 'Disminuir tamaño del texto'
        }).text('A−');

        var $textoMas = $('<button>', {
            type: 'button',
            class: 'lb-text-btn',
            'aria-label': 'Aumentar tamaño del texto'
        }).text('A+');

        var $estadoTexto = $('<span>', {
            class: 'sr-only',
            'aria-live': 'polite'
        }).text('Tamaño de texto normal');

        $controlesTexto.append($textoMenos, $textoMas, $estadoTexto);
        $('body').append($controlesTexto);

        function actualizarEscalaTexto() {
            $('body').css('--lb-text-scale', escalaTexto);
            $estadoTexto.text(
                escalaTexto === 1
                    ? 'Tamaño de texto normal'
                    : 'Tamaño de texto ' + Math.round(escalaTexto * 100) + ' por ciento'
            );
            $textoMenos.prop('disabled', escalaTexto <= 0.9);
            $textoMas.prop('disabled', escalaTexto >= 1.3);
        }

        $textoMas.on('click', function () {
            escalaTexto = Math.min(1.3, Math.round((escalaTexto + 0.1) * 10) / 10);
            actualizarEscalaTexto();
        });

        $textoMenos.on('click', function () {
            escalaTexto = Math.max(0.9, Math.round((escalaTexto - 0.1) * 10) / 10);
            actualizarEscalaTexto();
        });

        actualizarEscalaTexto();

        // Botón flotante para regresar al inicio de la página.
        var $volverArriba = $('<button>', {
            type: 'button',
            class: 'lb-back-to-top',
            'aria-label': 'Volver al inicio de la página'
        }).html(
            '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">' +
            '<path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
            '</svg>'
        );

        $('body').append($volverArriba);

        function actualizarBotonArriba() {
            $volverArriba.toggleClass('is-visible', $(window).scrollTop() > 300);
        }

        $(window).on('scroll.lbBackToTop', actualizarBotonArriba);
        actualizarBotonArriba();

        $volverArriba.on('click', function () {
            $('html, body').animate({ scrollTop: 0 }, 500);
        });

        console.log('[Luz & Bloom] Módulos de filtrado y validación listos.');
    });

})(jQuery);
