document.addEventListener('DOMContentLoaded', () => {
    const btnDonas = document.getElementById('btn-donas');
    const listaPaises = document.getElementById('lista-paises');

    if (btnDonas && listaPaises) {
        btnDonas.addEventListener('click', (evento) => {
            evento.preventDefault();
            
            if (listaPaises.style.display === 'none') {
                listaPaises.style.display = 'block';
            } else {
                listaPaises.style.display = 'none';
            }
        });
    }

    // Funcionalidad para el selector de historias en historia.html
    const paisSelect = document.getElementById('pais-select');
    const historiaItems = document.querySelectorAll('.historia-item');

    if (paisSelect && historiaItems.length > 0) {
        paisSelect.addEventListener('change', (e) => {
            const paisSeleccionado = e.target.value;

            // Ocultar todas las historias
            historiaItems.forEach(item => {
                item.classList.remove('active');
            });

            // Mostrar la historia seleccionada
            if (paisSeleccionado) {
                const historiaActiva = document.getElementById(paisSeleccionado);
                if (historiaActiva) {
                    historiaActiva.classList.add('active');
                }
            }
        });
    }

    // redireccionar al seleccionar dona en la página de donas
    const donaSelect = document.getElementById('pais-dona-select');
    if (donaSelect) {
        donaSelect.addEventListener('change', (e) => {
            const destino = e.target.value;
            if (destino) {
                window.location.href = destino;
            }
        });
    }

    // validación básica del formulario de pedidos
    const pedidosForm = document.getElementById('pedidos-form');
    if (pedidosForm) {
        pedidosForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const seleccionadas = pedidosForm.querySelectorAll('input[name="dona"]:checked');
            if (seleccionadas.length === 0) {
                alert('Por favor selecciona al menos una dona.');
                return;
            }

            // Construir cuerpo del correo con cantidades
            let cuerpo = 'Pedido de donas:%0D%0A';
            seleccionadas.forEach(chk => {
                const pais = chk.value;
                const campoCantidad = chk.dataset.cantidad;
                const cantidadInput = pedidosForm.querySelector('input[name="' + campoCantidad + '"]');
                let cantidad = cantidadInput ? cantidadInput.value : '1';
                cuerpo += pais + ' - Cantidad: ' + cantidad + '%0D%0A';
            });

            // añadir datos del cliente
            const nombre = encodeURIComponent(pedidosForm.nombre.value);
            const email = encodeURIComponent(pedidosForm.email.value);
            const telefono = encodeURIComponent(pedidosForm.telefono.value);
            const direccion = encodeURIComponent(pedidosForm.direccion.value);
            cuerpo += '%0D%0ADatos del cliente:%0D%0A';
            cuerpo += 'Nombre: ' + nombre + '%0D%0A';
            cuerpo += 'Email: ' + email + '%0D%0A';
            cuerpo += 'Teléfono: ' + telefono + '%0D%0A';
            cuerpo += 'Dirección: ' + direccion + '%0D%0A';

            // redirigir a mailto
            const destinatario = 'avrilmtzreyes@gmail.com';
            const asunto = 'Nuevo pedido de donas';
            window.location.href = 'mailto:' + destinatario + '?subject=' + encodeURIComponent(asunto) + '&body=' + cuerpo;

            pedidosForm.reset();
        });
    }
});
