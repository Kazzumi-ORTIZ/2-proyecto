// BOTONES DE AGREGAR PRODUCTOS

const botones = document.querySelectorAll(".btn-agregar");

botones.forEach((boton) => {

    boton.addEventListener("click", (e) => {

        e.stopPropagation();

        const tarjeta =
            boton.closest(".oferta-card");

        const producto =
            tarjeta.dataset.producto;

        alert("Agregado: " + producto);
    });

});


// FORMULARIO DE CONTACTO

const formulario =
    document.getElementById("contactForm");

formulario.addEventListener("submit", (e) => {

    e.preventDefault();

    alert(
        "¡Mensaje enviado! Don Víctor te responderá pronto."
    );

    formulario.reset();

});