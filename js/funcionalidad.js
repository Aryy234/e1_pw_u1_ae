document.addEventListener('DOMContentLoaded', function() {
    const btnAgregar = document.getElementById('btnAgregar');
    const nombre = document.getElementById('nombre');
    const apellido = document.getElementById('apellido');
    const cuerpoTabla = document.getElementById('cuerpoTabla');
    const formulario = document.getElementById('formularioRegistro');

    btnAgregar.addEventListener('click', agregarRegistro);

    function agregarRegistro() {
        const nombreValor = nombre.value.trim();
        const apellidoValor = apellido.value.trim();

        if (nombreValor === '' || apellidoValor === '') {
            mostrarMensaje('Por favor, complete todos los campos', 'error');
            return;
        }

        const fila = document.createElement('tr');
        
        const celdaNombre = document.createElement('td');
        celdaNombre.textContent = nombreValor;
        
        const celdaApellido = document.createElement('td');
        celdaApellido.textContent = apellidoValor;

        fila.appendChild(celdaNombre);
        fila.appendChild(celdaApellido);
        
        cuerpoTabla.appendChild(fila);

        formulario.reset();
        nombre.focus();
        
        mostrarMensaje('Registro agregado exitosamente', 'exito');
    }

    function mostrarMensaje(texto, tipo) {
        const mensajeExistente = document.querySelector('.mensaje');
        if (mensajeExistente) {
            mensajeExistente.remove();
        }

        const mensaje = document.createElement('div');
        mensaje.className = `mensaje mensaje-${tipo}`;
        mensaje.textContent = texto;
        
        const formularioContainer = document.querySelector('.formulario-container');
        formularioContainer.insertBefore(mensaje, formulario);

        setTimeout(() => {
            mensaje.remove();
        }, 3000);
    }
});