// Menangani interaksi pengiriman form di halaman Contact
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contactForm");
    
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault(); // Mencegah reload halaman nyata
            
            // Mengambil input nilai dari form
            const nama = contactForm.elements[0].value;
            const email = contactForm.elements[1].value;
            
            // Memberikan respon balik interaktif menggunakan JavaScript
            alert(`Halo ${nama}! Terima kasih telah menghubungi saya. Pesan Anda telah disimulasikan terkirim melalui JavaScript.`);
            
            // Reset form setelah dikirim
            contactForm.reset();
        });
    }
});

// Fitur Tambahan JavaScript: Toggle Dark Mode Sederhana
function ubahMode() {
    document.body.classList.toggle("dark-theme");
}