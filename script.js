function openEnvelope() {
    document.getElementById('screen-envelope').classList.remove('active');
    document.getElementById('screen-journey').classList.add('active');
}

function backToEnvelope() {
    document.getElementById('screen-journey').classList.remove('active');
    document.getElementById('screen-envelope').classList.add('active');
}

function fabricsNext() {
    document.getElementById('screen-journey').classList.remove('active');
    document.getElementById('screen-menu').classList.add('active');
}

function goToMenu() {
    document.getElementById('screen-journey').classList.remove('active');
    document.getElementById('screen-menu').classList.add('active');
}

function backToJourney() {
    document.getElementById('screen-menu').classList.remove('active');
    document.getElementById('screen-journey').classList.add('active');
}

function showSection(sectionId) {
    document.getElementById('screen-menu').classList.remove('active');
    document.getElementById('screen-' + sectionId).classList.add('active');
}

function backToMenu() {
    // Menyembunyikan semua section detail yang sedang aktif
    const details = document.querySelectorAll('.section-detail');
    details.forEach(detail => detail.classList.remove('active'));
    
    document.getElementById('screen-menu').classList.add('active');
}