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

        console.log('[Luz & Bloom] Módulos de filtrado y validación listos.');
    });

})(jQuery);
