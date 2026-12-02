(() => {
  'use strict';

  const form = document.getElementById('formulario');
  const cancelBtn = document.getElementById('btnCancelar');

  if (!form) return;

  form.addEventListener('submit', (event) => {
    if (!form.checkValidity()) {
      event.preventDefault();
      event.stopPropagation();
    }

    form.classList.add('was-validated');
  }, false);

  if (cancelBtn) {
    cancelBtn.addEventListener('click', () => {
      form.classList.remove('was-validated');
    });
  }
})();