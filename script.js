document.addEventListener('DOMContentLoaded', () => {
    
    // Función maestra a prueba de errores
    function setupModal(modalId, openBtnId, closeBtnId) {
        const modal = document.getElementById(modalId);
        const openBtn = document.getElementById(openBtnId);
        const closeBtn = document.getElementById(closeBtnId);

        // Solo le agrega la función de abrir si el botón realmente existe en la página
        if (modal && openBtn && closeBtn) {
            openBtn.addEventListener('click', (e) => {
                e.preventDefault();
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });

            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            });

            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                    document.body.style.overflow = 'auto';
                }
            });
        }
    }

    // Activamos todos los modales de forma segura
    setupModal('taxi-modal', 'open-taxi-modal', 'close-taxi-modal');
    setupModal('pomodoro-modal', 'open-pomodoro-modal', 'close-pomodoro-modal');
    setupModal('ba-modal', 'open-ba-modal', 'close-ba-modal');
    setupModal('coffee-modal', 'open-coffee-modal', 'close-coffee-modal');
    
    // Dejamos el de Excel por si algún día lo agregas a tu portafolio, ¡ya no romperá nada!
    setupModal('excel-modal', 'open-excel-modal', 'close-excel-modal'); 

});