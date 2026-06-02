/* ============================================
   Sistema de Gestion Comercial
   Logica del formulario de ventas
   ============================================ */

(function () {
    'use strict';

    const IVA_PORCENTAJE = 0.19;

    const selectProducto = document.getElementById('producto');
    const inputCantidad = document.getElementById('cantidad');
    const btnAgregar = document.getElementById('btn-agregar');
    const tbody = document.getElementById('detalle-body');
    const spanSubtotal = document.getElementById('subtotal');
    const spanIva = document.getElementById('iva');
    const spanTotal = document.getElementById('total');
    const inputFecha = document.getElementById('fecha');
    const form = document.getElementById('form-venta');

    if (!form) return;

    if (inputFecha) {
        inputFecha.value = new Date().toISOString().split('T')[0];
    }

    const detalle = [];

    function formatoMoneda(valor) {
        return '$ ' + valor.toLocaleString('es-CO');
    }

    function renderizar() {
        if (detalle.length === 0) {
            tbody.innerHTML = '<tr class="vacio"><td colspan="5">No se han agregado productos.</td></tr>';
        } else {
            tbody.innerHTML = detalle.map((item, idx) => `
                <tr>
                    <td>${item.nombre}</td>
                    <td>${item.cantidad}</td>
                    <td>${formatoMoneda(item.precio)}</td>
                    <td>${formatoMoneda(item.subtotal)}</td>
                    <td><button type="button" class="btn btn-secondary" data-idx="${idx}">Quitar</button></td>
                </tr>
            `).join('');
        }

        const subtotal = detalle.reduce((sum, item) => sum + item.subtotal, 0);
        const iva = Math.round(subtotal * IVA_PORCENTAJE);
        const total = subtotal + iva;

        spanSubtotal.textContent = formatoMoneda(subtotal);
        spanIva.textContent = formatoMoneda(iva);
        spanTotal.textContent = formatoMoneda(total);
    }

    btnAgregar.addEventListener('click', function () {
        const opt = selectProducto.options[selectProducto.selectedIndex];
        const id = selectProducto.value;
        if (!id) {
            alert('Seleccione un producto.');
            return;
        }

        const cantidad = parseInt(inputCantidad.value, 10);
        if (isNaN(cantidad) || cantidad < 1) {
            alert('Ingrese una cantidad valida.');
            return;
        }

        const precio = parseInt(opt.dataset.precio, 10);
        const nombre = opt.textContent.split(' - ')[0];

        const existente = detalle.find(d => d.id === id);
        if (existente) {
            existente.cantidad += cantidad;
            existente.subtotal = existente.cantidad * existente.precio;
        } else {
            detalle.push({
                id: id,
                nombre: nombre,
                precio: precio,
                cantidad: cantidad,
                subtotal: precio * cantidad
            });
        }

        renderizar();
        inputCantidad.value = 1;
        selectProducto.value = '';
    });

    tbody.addEventListener('click', function (e) {
        if (e.target.tagName === 'BUTTON' && e.target.dataset.idx !== undefined) {
            const idx = parseInt(e.target.dataset.idx, 10);
            detalle.splice(idx, 1);
            renderizar();
        }
    });

    form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (detalle.length === 0) {
            alert('Agregue al menos un producto a la venta.');
            return;
        }
        if (!form.cliente.value) {
            alert('Seleccione un cliente.');
            return;
        }
        alert('Venta confirmada (demo). En el sistema final se enviaria al servidor.');
        detalle.length = 0;
        renderizar();
        form.reset();
        if (inputFecha) {
            inputFecha.value = new Date().toISOString().split('T')[0];
        }
    });
})();
