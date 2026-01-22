/**
 * Project: Lucien Luicy Portfolio
 * Feature: System Initialization (Loader)
 */

// Paksa browser untuk scroll ke paling atas saat refresh
window.onbeforeunload = function () {
    window.scrollTo(0, 0);
};

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

// Tambahan: Pastikan saat DOM siap, posisi di (0,0)
document.addEventListener('DOMContentLoaded', () => {
    window.scrollTo(0, 0);
    
    // ... kode loader kamu yang sudah ada ...
});

document.addEventListener('DOMContentLoaded', () => {
    const loader = document.querySelector('#loader');

    // Pastikan element loader ada sebelum menjalankan fungsi
    if (loader) {
        console.log("System: Initializing assets...");

        // Jalankan fungsi setelah delay 2.5 detik
        setTimeout(() => {
            loader.classList.add('loader-hidden');
            console.log("System: Online. Welcome, Lucien.");
        }, 2500);
    }
});
