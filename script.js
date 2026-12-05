document.addEventListener("DOMContentLoaded", () => {
    const contactForm = document.getElementById("contactForm");
    const formFeedback = document.getElementById("formFeedback");
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navbarCollapse = document.getElementById("navbarNav");

    // Cerrar menú hamburguesa en móvil al hacer clic en un enlace
    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            if (navbarCollapse && navbarCollapse.classList.contains("show")) {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                if (bsCollapse) bsCollapse.hide();
            }
        });
    });

    // Validación y mensaje de confirmación visual del formulario (en contacto.html)
    if (contactForm && formFeedback) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();
            event.stopPropagation();

            formFeedback.classList.add("d-none");
            formFeedback.classList.remove("alert-success", "alert-danger");

            if (!contactForm.checkValidity()) {
                contactForm.classList.add("was-validated");
                formFeedback.innerHTML = `
                    <i class="bi bi-exclamation-triangle-fill me-2"></i>
                    <strong>Faltan completar datos:</strong> Por favor revisá los campos marcados en rojo antes de enviar.
                `;
                formFeedback.classList.add("alert-danger");
                formFeedback.classList.remove("d-none");
                return;
            }

            const nombreUsuario = document.getElementById("nombre").value.trim();
            const motivoConsulta = document.getElementById("motivo").value;

            formFeedback.innerHTML = `
                <i class="bi bi-check-circle-fill me-2"></i>
                <strong>¡Consulta enviada con éxito, ${nombreUsuario}!</strong><br>
                Recibimos tu mensaje sobre <em>"${motivoConsulta}"</em>. El equipo de <strong>PlanetaNotebooks</strong> te va a responder a la brevedad.
            `;
            formFeedback.classList.add("alert-success");
            formFeedback.classList.remove("d-none");

            contactForm.reset();
            contactForm.classList.remove("was-validated");
        });
    }
});