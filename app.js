
// ============================================
// CATÁLOGO DE PELÍCULAS
// Almacenamiento temporal con localStorage
// ============================================

// Obtener películas almacenadas
function obtenerPeliculas() {

    const peliculas = JSON.parse(
        localStorage.getItem('peliculas')
    ) || [];

    const peliculasDiv = document.getElementById('peliculas');

    peliculasDiv.innerHTML = '';

    peliculas.forEach(pelicula => {

        const div = document.createElement('div');

        div.className = 'pelicula';

        div.innerHTML = `
            <img src="${pelicula.imagen}" alt="${pelicula.nombre}"
                 onerror="this.src='https://placehold.co/300x200?text=Sin+imagen'">

            <h3>${pelicula.nombre}</h3>

            <p><strong>Director:</strong> ${pelicula.director}</p>

            <p><strong>Año:</strong> ${pelicula.año}</p>

            <p><strong>Duración:</strong> ${pelicula.duracion} min</p>

            <p><strong>Calificación:</strong> ${pelicula.calificacion}</p>

            <div class="card-buttons">

                <button onclick="actualizarPelicula(${pelicula.id})">
                    Actualizar
                </button>

                <button class="delete"
                    onclick="eliminarPelicula(${pelicula.id})">
                    Eliminar
                </button>

            </div>
        `;

        peliculasDiv.appendChild(div);

    });

}


// ============================================
// CREAR O ACTUALIZAR PELÍCULA
// ============================================

function guardarPelicula() {

    const id = document.getElementById('peliculaId').value;

    const nombre = document.getElementById('nombre').value.trim();
    const director = document.getElementById('director').value.trim();
    const duracion = parseInt(document.getElementById('duracion').value);
    const año = parseInt(document.getElementById('año').value);
    const calificacion = parseFloat(
        document.getElementById('calificacion').value
    );
    const imagen = document.getElementById('imagen').value.trim();


    // Validar campos
    if (
        !nombre ||
        !director ||
        isNaN(duracion) ||
        isNaN(año) ||
        isNaN(calificacion) ||
        !imagen ||
        duracion <= 0 ||
        año <= 0 ||
        calificacion < 0 ||
        calificacion > 10
    ) {

        alert('Completa todos los campos correctamente. La calificación debe estar entre 0 y 10.');

        return;
    }


    // Obtener películas existentes
    const peliculas = JSON.parse(
        localStorage.getItem('peliculas')
    ) || [];


    if (id) {

        // PUT: actualizar película

        const indice = peliculas.findIndex(
            pelicula => pelicula.id === Number(id)
        );

        if (indice === -1) {
            alert('Película no encontrada.');
            return;
        }

        peliculas[indice] = {
            id: Number(id),
            nombre,
            director,
            duracion,
            año,
            calificacion,
            imagen
        };

        alert('Película actualizada correctamente.');

    } else {

        // POST: crear película

        const nuevaPelicula = {

            id: Date.now(),
            nombre,
            director,
            duracion,
            año,
            calificacion,
            imagen

        };

        peliculas.push(nuevaPelicula);

        alert('Película creada correctamente.');

    }


    // Guardar cambios
    localStorage.setItem(
        'peliculas',
        JSON.stringify(peliculas)
    );


    limpiarCampos();

    obtenerPeliculas();

}


// ============================================
// ELIMINAR PELÍCULA
// ============================================

function eliminarPelicula(id) {

    if (!confirm('¿Estás seguro de eliminar esta película?')) {
        return;
    }

    let peliculas = JSON.parse(
        localStorage.getItem('peliculas')
    ) || [];


    // DELETE: eliminar película
    peliculas = peliculas.filter(
        pelicula => pelicula.id !== Number(id)
    );


    localStorage.setItem(
        'peliculas',
        JSON.stringify(peliculas)
    );


    alert('Película eliminada correctamente.');

    obtenerPeliculas();

}


// ============================================
// CARGAR PELÍCULA PARA ACTUALIZAR
// ============================================

function actualizarPelicula(id) {

    const peliculas = JSON.parse(
        localStorage.getItem('peliculas')
    ) || [];


    const pelicula = peliculas.find(
        pelicula => pelicula.id === Number(id)
    );


    if (!pelicula) {

        alert('Película no encontrada.');

        return;
    }


    // Cargar datos en el formulario
    document.getElementById('peliculaId').value = pelicula.id;

    document.getElementById('nombre').value = pelicula.nombre;

    document.getElementById('director').value = pelicula.director;

    document.getElementById('duracion').value = pelicula.duracion;

    document.getElementById('año').value = pelicula.año;

    document.getElementById('calificacion').value = pelicula.calificacion;

    document.getElementById('imagen').value = pelicula.imagen;


    // Cambiar botones
    document.getElementById('btnGuardar').textContent =
        'Guardar cambios';

    document.getElementById('btnCancelar').style.display =
        'inline-block';


    // Regresar al formulario
    window.scrollTo(0, 0);

}


// ============================================
// LIMPIAR FORMULARIO
// ============================================

function limpiarCampos() {

    document.getElementById('peliculaId').value = '';

    document.getElementById('nombre').value = '';

    document.getElementById('director').value = '';

    document.getElementById('duracion').value = '';

    document.getElementById('año').value = '';

    document.getElementById('calificacion').value = '';

    document.getElementById('imagen').value = '';


    document.getElementById('btnGuardar').textContent =
        'Crear Película';

    document.getElementById('btnCancelar').style.display =
        'none';

}


// ============================================
// INICIAR APLICACIÓN
// ============================================

obtenerPeliculas();
