const formulario = document.getElementById('registroForm');
const mensajeDiv = document.getElementById('mensaje');

formulario.addEventListener('submit', async (e) => {
    e.preventDefault(); // Evita que la página se recargue

    // 1. Capturar los datos del formulario
    const formData = new FormData(formulario);
    const datos = Object.fromEntries(formData.entries());

    // 2. Configurar la URL de destino
    const URL_DESTINO = 'https://n8n.lab-motiontech.com.mx/webhook-test/formulario-registro'; 

    try {
        mensajeDiv.textContent = 'Enviando...';
        
        // 3. Realizar la petición Fetch
        const respuesta = await fetch(URL_DESTINO, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(datos)
        });

        if (respuesta.ok) {
            mensajeDiv.style.color = 'green';
            mensajeDiv.textContent = '¡Datos enviados con éxito!';
            formulario.reset(); // Limpia el formulario
        } else {
            throw new Error('Error en la respuesta del servidor');
        }

    } catch (error) {
        console.error('Error:', error);
        mensajeDiv.style.color = 'red';
        mensajeDiv.textContent = 'Hubo un error al enviar los datos.';
    }
});