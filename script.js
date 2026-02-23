document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('taxi-modal');
    const openBtn = document.getElementById('open-taxi-modal');
    const closeBtn = document.getElementById('close-taxi-modal');

    // Abrir modal
    openBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Evita que la página salte hacia arriba
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Evita que el fondo haga scroll
    });

    // Cerrar modal con la X
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Devuelve el scroll
    });

    // Cerrar modal haciendo clic afuera de la caja
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
});

// Logic for PomodoroCrew Modal
    const pomoModal = document.getElementById('pomodoro-modal');
    const openPomoBtn = document.getElementById('open-pomodoro-modal');
    const closePomoBtn = document.getElementById('close-pomodoro-modal');

    openPomoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        pomoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closePomoBtn.addEventListener('click', () => {
        pomoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    pomoModal.addEventListener('click', (e) => {
        if (e.target === pomoModal) {
            pomoModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });


// Logic for BA Dashboard Modal
    const baModal = document.getElementById('ba-modal');
    const openBaBtn = document.getElementById('open-ba-modal');
    const closeBaBtn = document.getElementById('close-ba-modal');

    openBaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        baModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeBaBtn.addEventListener('click', () => {
        baModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    baModal.addEventListener('click', (e) => {
        if (e.target === baModal) {
            baModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });

    // Logic for Excel Modal
    const excelModal = document.getElementById('excel-modal');
    const openExcelBtn = document.getElementById('open-excel-modal');
    const closeExcelBtn = document.getElementById('close-excel-modal');

    openExcelBtn.addEventListener('click', (e) => {
        e.preventDefault();
        excelModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeExcelBtn.addEventListener('click', () => {
        excelModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });

    excelModal.addEventListener('click', (e) => {
        if (e.target === excelModal) {
            excelModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });