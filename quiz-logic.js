
const quizData = {
    siaga: [
        {
            question: "Apa bunyi Dwi Satya yang pertama?",
            options: [
                "Aku berjanji akan bersungguh-sungguh menjalankan kewajibanku terhadap Tuhan dan Negara Kesatuan Republik Indonesia",
                "Siaga itu menurut ayah bundanya",
                "Siaga itu berani dan tidak putus asa",
                "Menolong sesama hidup dan mempersiapkan diri membangun masyarakat"
            ],
            correct: 0
        },
        {
            question: "Berapa usia anggota Pramuka Siaga?",
            options: [
                "7-10 tahun",
                "11-15 tahun",
                "16-20 tahun",
                "21-25 tahun"
            ],
            correct: 0
        },
        {
            question: "Apa warna dasar tanda pelantikan Pramuka Siaga?",
            options: [
                "Merah",
                "Coklat",
                "Hijau",
                "Kuning"
            ],
            correct: 1
        },
        {
            question: "Siapa Bapak Pramuka Sedunia?",
            options: [
                "Sri Sultan Hamengkubuwono IX",
                "Baden Powell",
                "Soekarno",
                "Husein Mutahar"
            ],
            correct: 1
        },
        {
            question: "Apa kode kehormatan Pramuka Siaga?",
            options: [
                "Tri Satya dan Dasa Darma",
                "Dwi Satya dan Dwi Darma",
                "Pancasila",
                "UUD 1945"
            ],
            correct: 1
        }
    ],
    penggalang: [
        {
            question: "Apa warna kacu leher Pramuka Penggalang?",
            options: [
                "Merah Putih",
                "Hijau",
                "Kuning",
                "Coklat"
            ],
            correct: 0
        },
        {
            question: "Baris berbaris menggunakan tongkat disebut?",
            options: [
                "Kolone Tongkat",
                "Pionering",
                "Semaphore",
                "Morse"
            ],
            correct: 0
        },
        {
            question: "Tanda Kecakapan Umum (TKU) Penggalang berbentuk?",
            options: [
                "Jajar Genjang",
                "Mayang Terurai",
                "Tunas Kelapa",
                "Lingkaran"
            ],
            correct: 1
        },
        {
            question: "Simpul yang digunakan untuk menyambung dua tali yang tidak sama besar adalah?",
            options: [
                "Simpul Mati",
                "Simpul Anyam",
                "Simpul Pangkal",
                "Simpul Jangkar"
            ],
            correct: 1
        },
        {
            question: "Ada berapa jumlah Dasa Darma?",
            options: [
                "5",
                "8",
                "10",
                "12"
            ],
            correct: 2
        }
    ],
    penegak: [
        {
            question: "Apa nama satuan terkecil dalam Penegak?",
            options: [
                "Regu",
                "Barung",
                "Sangga",
                "Reka"
            ],
            correct: 2
        },
        {
            question: "Warna dasar tanda jabatan Penegak adalah?",
            options: [
                "Hijau",
                "Merah",
                "Kuning",
                "Coklat"
            ],
            correct: 2
        },
        {
            question: "Berapa usia anggota Pramuka Penegak?",
            options: [
                "11-15 tahun",
                "16-20 tahun",
                "21-25 tahun",
                "7-10 tahun"
            ],
            correct: 1
        },
        {
            question: "Saka yang bergerak di bidang kesehatan adalah?",
            options: [
                "Saka Bhayangkara",
                "Saka Bahari",
                "Saka Bakti Husada",
                "Saka Dirgantara"
            ],
            correct: 2
        },
        {
            question: "Pertemuan besar Pramuka Penegak dan Pandega disebut?",
            options: [
                "Jambore",
                "Pesta Siaga",
                "Raimuna",
                "Lomba Tingkat"
            ],
            correct: 2
        }
    ],
    "sku-ramu": [
        {
            question: "SKU Ramu merupakan tingkatan pertama dalam Syarat Kecakapan Umum untuk golongan?",
            options: ["Siaga", "Penggalang", "Penegak", "Pandega"],
            correct: 1
        },
        {
            question: "Berapa kali minimal latihan yang harus diikuti untuk pelantikan Ramu?",
            options: ["4 kali", "6 kali", "8 kali", "10 kali"],
            correct: 2
        },
        {
            question: "Pengamalan sila pertama Pancasila dalam kegiatan Pramuka adalah?",
            options: ["Gotong royong", "Beribadah sesuai agama masing-masing", "Musyawarah", "Bersikap adil"],
            correct: 1
        },
        {
            question: "Sikap saat menyanyikan lagu Indonesia Raya adalah?",
            options: ["Duduk tenang", "Berdiri tegak sikap sempurna", "Hormat tangan", "Menunduk"],
            correct: 1
        },
        {
            question: "Isi Dasa Darma ke-5 adalah?",
            options: ["Rela menolong dan tabah", "Disiplin, berani dan setia", "Hemat, cermat dan bersahaja", "Rajin, terampil dan gembira"],
            correct: 0
        }
    ],
    "sku-rakit": [
        {
            question: "Warna tanda kecakapan umum (TKU) Penggalang Rakit adalah?",
            options: ["Merah dengan dua mayang", "Merah dengan satu mayang", "Merah dengan tiga mayang", "Coklat"],
            correct: 0
        },
        {
            question: "Alat utama untuk kegiatan pionering adalah?",
            options: ["Kompas dan Peta", "Tali dan Tongkat", "Semafor", "Tenda"],
            correct: 1
        },
        {
            question: "Manakah yang termasuk Sandi Pramuka?",
            options: ["Sandi Morse", "Sandiwara", "Sandiaga", "Sandiwich"],
            correct: 0
        },
        {
            question: "Langkah pertama dalam pertolongan gawat darurat (PPGD) adalah?",
            options: ["Memberi nafas buatan", "Memeriksa kesadaran korban", "Membawa ke rumah sakit", "Memberi obat"],
            correct: 1
        },
        {
            question: "Arah mata angin 90 derajat menunjukkan arah?",
            options: ["Utara", "Timur", "Selatan", "Barat"],
            correct: 1
        }
    ],
    "sku-terap": [
        {
            question: "Tingkatan tertinggi dalam SKU Penggalang adalah?",
            options: ["Ramu", "Rakit", "Terap", "Garuda"],
            correct: 2
        },
        {
            question: "Berapa lama waktu minimal masa bakti Penggalang Terap sebelum menjadi Penggalang Garuda?",
            options: ["1 bulan", "3 bulan", "4 bulan", "6 bulan"],
            correct: 2
        },
        {
            question: "Teknik membuat peta perjalanan disebut juga?",
            options: ["Panorama", "Peta Pita", "Peta Topografi", "Sketsa"],
            correct: 1
        },
        {
            question: "Simpul yang digunakan untuk turun ke jurang (repling) adalah?",
            options: ["Simpul Mati", "Simpul Pangkal", "Simpul Kursi", "Simpul Nelayan"],
            correct: 2
        },
        {
            question: "Apa arti kiasan warna merah pada kacu leher?",
            options: ["Kesucian", "Keberanian", "Kesetiaan", "Kewibawaan"],
            correct: 1
        }
    ]
};

let currentQuiz = null;
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

function startQuiz(category) {
    if (!quizData[category]) return;

    currentQuiz = quizData[category];
    currentQuestionIndex = 0;
    score = 0;
    selectedOption = null;

    // Show Modal
    const modal = document.querySelector('.modal-overlay');
    modal.classList.add('active');

    // Set Title
    // Replace dashes with spaces and capitalize words
    const title = category.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
    document.getElementById('quiz-title').textContent = userFacingTitle(title);

    showQuestion();
}

function userFacingTitle(title) {
    if (title.includes('Sku')) return "Ujian " + title.replace('Sku', 'SKU');
    return "Kuis " + title;
}

function showQuestion() {
    const questionData = currentQuiz[currentQuestionIndex];

    // Update Question Count
    document.getElementById('question-count').textContent = `Soal ${currentQuestionIndex + 1} dari ${currentQuiz.length}`;

    // Update Question Text
    document.getElementById('question-text').textContent = questionData.question;

    // Create Options
    const optionsGrid = document.querySelector('.options-grid');
    optionsGrid.innerHTML = '';

    questionData.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.onclick = () => selectOption(index, btn);
        optionsGrid.appendChild(btn);
    });

    // Show Next Button or Finish
    const nextBtn = document.getElementById('next-btn');
    nextBtn.textContent = currentQuestionIndex === currentQuiz.length - 1 ? 'Selesai' : 'Lanjut';
    nextBtn.style.display = 'none'; // Hide until selected

    // Hide Result view if visible
    document.querySelector('.quiz-body').style.display = 'block';
    document.querySelector('.quiz-result').style.display = 'none';
    document.querySelector('.quiz-footer').style.display = 'flex';
}

function selectOption(index, btn) {
    // Disable all buttons
    const buttons = document.querySelectorAll('.option-btn');
    buttons.forEach(b => b.disabled = true);

    selectedOption = index;
    const correctIndex = currentQuiz[currentQuestionIndex].correct;

    if (index === correctIndex) {
        btn.classList.add('correct');
        score++;
    } else {
        btn.classList.add('wrong');
        // Show correct answer
        buttons[correctIndex].classList.add('correct');
    }

    // Show Next Button
    document.getElementById('next-btn').style.display = 'block';
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < currentQuiz.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector('.quiz-body').style.display = 'none';
    document.querySelector('.quiz-footer').style.display = 'none';

    const resultDiv = document.querySelector('.quiz-result');
    resultDiv.style.display = 'block';

    // Calculate Score
    const total = currentQuiz.length;
    const finalScore = Math.round((score / total) * 100);

    document.getElementById('score-number').textContent = finalScore;
    document.getElementById('score-text').textContent = `Kamu menjawab ${score} dari ${total} soal dengan benar!`;
}

function closeQuiz() {
    document.querySelector('.modal-overlay').classList.remove('active');
}

// Add event listener to modal overlay to close when clicking outside
document.querySelector('.modal-overlay').addEventListener('click', function (e) {
    if (e.target === this) {
        closeQuiz();
    }
});
