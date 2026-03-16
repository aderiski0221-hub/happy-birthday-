// --- Konfigurasi ---

// Nama yang dirayakan
const personName = "Sofiatul Zahra";

// Kata ucapan estetik (gunakan <br> untuk baris baru)
const birthdayMessage = `Happy Birthday, Dear ${personName}. ✨<br><br>Hari ini adalah perayaan tentang dirimu yang luar biasa. Semoga di usia yang baru ini, hatimu selalu didekap kebahagiaan, langkahmu dituntun menuju kesuksesan, dan setiap impianmu perlahan menjadi nyata.<br><br>Teruslah bersinar dan menjadi inspirasi. You deserve all the love and joy in the world. ❤️`;

// Elemen DOM
const btnOpen = document.getElementById('btn-open');
const mainCard = document.getElementById('main-card');
const typedMessageEl = document.getElementById('typed-message');
const cursor = document.getElementById('cursor');

// --- Main Event ---

btnOpen.addEventListener('click', () => {
    // 1. Sembunyikan tombol pembuka
    btnOpen.classList.add('hidden');

    // 2. Tampilkan kartu utama (dengan animasi CSS)
    mainCard.classList.remove('hidden');
    setTimeout(() => {
        mainCard.classList.add('show');
    }, 100); // Delay sedikit agar trigger CSS transisi jalan

    // 3. Ubah Background (menjadi sedikit lebih gelap agar kartu 'glass' menonjol)
    document.body.style.backgroundColor = "#feebee";

    // 4. Mulai Efek Mengetik setelah kartu selesai muncul
    setTimeout(() => {
        typeWriter(birthdayMessage, 0);
    }, 1200);

    // 5. Jalankan Hujan Confetti Estetik (Rose Gold & Gold)
    createPremiumConfetti(70);
});

// --- Fungsi Efek Mengetik (Typewriter) ---

function typeWriter(text, i) {
    // Cek jika teks mengandung HTML tag seperti <br>
    if (text.endsWith('<br>', i + 4)) {
        typedMessageEl.innerHTML += '<br>';
        i += 4; // Lewati tag <br>
        setTimeout(() => typeWriter(text, i), 100); // Delay sedikit setelah baris baru
        return;
    }

    if (i < text.length) {
        // Menambahkan karakter satu per satu (bisa teks atau HTML entity seperti emoji)
        if (text.charAt(i) === '<') {
            // Ini untuk menangani tag HTML lain jika ada
            let tagEnd = text.indexOf('>', i);
            typedMessageEl.innerHTML += text.substring(i, tagEnd + 1);
            i = tagEnd + 1;
        } else {
            typedMessageEl.innerHTML += text.charAt(i);
            i++;
        }
        
        // Kecepatan ketik dibuat agak lambat agar terasa puitis (70ms - 90ms)
        const typingSpeed = Math.floor(Math.random() * (90 - 70 + 1)) + 70; 
        setTimeout(() => typeWriter(text, i), typingSpeed);
    } else {
        // Selesai mengetik: kursor tetap berkedip, atau hilangkan:
        // cursor.style.display = 'none';
    }
}

// --- Fungsi Animasi Confetti Premium ---

function createPremiumConfetti(num) {
    // Palet warna Rose Gold, Gold, dan Champagne
    const colors = ['#e2a9b0', '#b36b74', '#ffd700', '#fff8e1', '#f48fb1'];
    
    for (let i = 0; i < num; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Posisi acak
        confetti.style.left = Math.random() * 100 + 'vw';
        
        // Warna acak dari palet
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Ukuran acak agar bervariasi
        const size = (Math.random() * 8 + 5) + 'px';
        confetti.style.width = size;
        confetti.style.height = size;
        
        // Animasi acak (delay & durasi)
        confetti.style.animationDelay = (Math.random() * 4) + 's';
        confetti.style.animationDuration = (Math.random() * 3 + 3) + 's'; // Lebih lambat & elegan
        
        // Bentuk acak (lingkaran atau kotak)
        if (Math.random() > 0.5) {
            confetti.style.borderSquare = '50%'; // Lingkaran
        }

        document.body.appendChild(confetti);
        
        // Hapus elemen setelah animasi selesai
        setTimeout(() => confetti.remove(), 7000);
    }
}