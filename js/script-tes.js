// ===============================
// DATA SOAL (TAMBAH SOAL DI SINI)
// ===============================
const categories = [
    {
        name: "PTSD",
        questions: [
            "Saya teringat kembali kejadian traumatis tanpa saya inginkan.",
            "Saya mengalami mimpi buruk.",
            "Saya merasa sangat terganggu oleh ingatan masa lalu.",
            "Saya menghindari hal yang mengingatkan trauma.",
            "Saya merasa waspada berlebihan.",
            "Saya mudah terkejut.",
            "Saya sulit tidur.",
            "Saya merasa mati rasa secara emosional.",
            "Saya menjauh dari orang lain.",
            "Saya merasa kejadian buruk bisa terulang."
        ]
    },
    {
        name: "Kecemasan",
        questions: [
            "Saya merasa gelisah atau tegang.",
            "Saya sulit mengendalikan rasa khawatir.",
            "Saya merasa takut tanpa alasan jelas.",
            "Saya sulit rileks.",
            "Jantung saya sering berdebar.",
            "Saya merasa cemas berlebihan.",
            "Saya mudah panik.",
            "Saya merasa tidak aman.",
            "Saya sulit berkonsentrasi karena cemas.",
            "Saya takut sesuatu buruk akan terjadi."
        ]
    },
    {
        name: "Depresi",
        questions: [
            "Saya merasa sedih hampir sepanjang hari.",
            "Saya kehilangan minat pada aktivitas sehari-hari.",
            "Saya merasa putus asa.",
            "Saya merasa lelah terus-menerus.",
            "Saya merasa tidak berharga.",
            "Saya sulit tidur.",
            "Nafsu makan saya berubah.",
            "Saya sulit berkonsentrasi.",
            "Saya merasa hidup tidak berarti.",
            "Saya merasa masa depan suram."
        ]
    }
];

// ===============================
// OPSI JAWABAN
// ===============================
const options = [
    { text: "Tidak Pernah", value: 0 },
    { text: "Jarang", value: 1 },
    { text: "Kadang-kadang", value: 2 },
    { text: "Sering", value: 3 }
];

// ===============================
// STATE
// ===============================
let currentCategory = 0;
let answers = {
    PTSD: [],
    Kecemasan: [],
    Depresi: []
};

// ===============================
// LOAD KATEGORI (10 SOAL SEKALIGUS)
// ===============================
function loadCategory() {
    const category = categories[currentCategory];
    document.getElementById("category").innerText = category.name;

    const list = document.getElementById("questionList");
    list.innerHTML = "";

    category.questions.forEach((q, index) => {
        const div = document.createElement("div");
        div.className = "question-item";

        div.innerHTML = `
            <p>${index + 1}. ${q}</p>
            ${options.map(opt => `
                <label>
                    <input 
                        type="radio"
                        name="q${index}"
                        value="${opt.value}"
                        data-category="${category.name.toLowerCase()}"
                        >

                    ${opt.text}
                </label>
            `).join("")}
        `;

        // EVENT LISTENER SETIAP JAWABAN
        div.querySelectorAll("input").forEach(input => {
            input.addEventListener("change", () => {
                const categoryName = categories[currentCategory].name;
                answers[categoryName][index] = parseInt(input.value);
                updateProgress();
            });
        });

        list.appendChild(div);
    });
}

// ===============================
// NEXT CATEGORY
// ===============================
function nextCategory() {
    const totalQuestions = categories[currentCategory].questions.length;
    const categoryName = categories[currentCategory].name;

    let allAnswered = true;
    document.getElementById("warningBox").style.display = "none";

    for (let i = 0; i < totalQuestions; i++) {
        const questionBox = document.querySelectorAll(".question-item")[i];
        const checked = document.querySelector(`input[name="q${i}"]:checked`);

        if (!checked) {
            allAnswered = false;
            questionBox.classList.add("unanswered");
        } else {
            questionBox.classList.remove("unanswered");
            answers[categoryName][i] = parseInt(checked.value);
        }
    }

    // ❌ Jika belum lengkap → tampilkan peringatan & scroll ke atas
    if (!allAnswered) {
        document.getElementById("warningBox").style.display = "flex";
        scrollToTop();
        return;
    }

    // ✅ Jika lengkap → lanjut kategori
    if (currentCategory < categories.length - 1) {
        currentCategory++;
        loadCategory();
        scrollToTop(); // ⬅️ AUTO SCROLL KE ATAS
    } else {
        finishTest();
        scrollToTop(); // ⬅️ saat tes selesai
    }
}

// ===============================
// PREVIOUS CATEGORY
// ===============================
function prevCategory() {
    if (currentCategory > 0) {
        currentCategory--;
        loadCategory();
    }
}

// ===============================
// PROGRESS BAR
// ===============================
function updateProgress() {
    let answeredCount = 0;
    const totalQuestions = 30;

    Object.values(answers).forEach(categoryAnswers => {
        categoryAnswers.forEach(ans => {
            if (ans !== undefined) answeredCount++;
        });
    });

    const percent = (answeredCount / totalQuestions) * 100;
    document.getElementById("progressBar").style.width = percent + "%";
}


// ===============================
// FINISH
// ===============================
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

let pendingExitUrl = null;

// Tangkap klik link navbar
document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();
        pendingExitUrl = this.getAttribute("href");
        openExitModal();
    });
});

function openExitModal() {
    document.getElementById("exitModal").style.display = "flex";
    feather.replace();
}

function closeExitModal() {
    document.getElementById("exitModal").style.display = "none";
    pendingExitUrl = null;
}

// Konfirmasi keluar
document.getElementById("confirmExit").addEventListener("click", () => {
    if (pendingExitUrl) {
        window.location.href = pendingExitUrl;
    }
});

function startTest() {
    const agree = document.getElementById("agreeTerms");

    if (!agree.checked) {
        alert("Anda harus menyetujui ketentuan sebelum memulai tes.");
        return;
    }

    document.getElementById("termsScreen").style.display = "none";
    document.getElementById("testScreen").style.display = "block";

    scrollToTop();
}

const agreeTerms = document.getElementById("agreeTerms");
const startBtn = document.getElementById("startBtn");

agreeTerms.addEventListener("change", () => {
    if (agreeTerms.checked) {
        startBtn.disabled = false;
        startBtn.classList.remove("disabled");
    } else {
        startBtn.disabled = true;
        startBtn.classList.add("disabled");
    }
});

const scores = {
    kecemasan: 0,
    depresi: 0,
    ptsd: 0
};

function finishTest() {
    calculateScore();
    showResult();
}

function calculateScore() {
    scores.kecemasan = 0;
    scores.depresi = 0;
    scores.ptsd = 0;

    Object.keys(answers).forEach(category => {
        answers[category].forEach(value => {
            if (value !== undefined) {
                scores[category.toLowerCase()] += value;
            }
        });
    });
}


function showResult() {
    document.getElementById('testScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'flex';
    document.getElementById("bar-ptsd").style.width = (scores.ptsd / 30) * 100 + "%";
    document.getElementById("bar-kecemasan").style.width = (scores.kecemasan / 30) * 100 + "%";
    document.getElementById("bar-depresi").style.width = (scores.depresi / 30) * 100 + "%";


    const scoreList = document.getElementById('scoreList');
    scoreList.innerHTML = `
        <p>🟡 Kecemasan: <strong>${scores.kecemasan}</strong></p>
        <p>🔵 Depresi: <strong>${scores.depresi}</strong></p>
        <p>🔴 PTSD: <strong>${scores.ptsd}</strong></p>
    `;
    

    const dominantCategory = Object.keys(scores)
        .reduce((a, b) => scores[a] > scores[b] ? a : b);

    renderConclusion(dominantCategory);
}

function renderConclusion(category) {
    const summary = document.getElementById('resultSummary');
    const visual = document.getElementById('resultCategory');
    const articleLink = document.getElementById('articleLink');

    const data = {
        kecemasan: {
            title: 'Indikasi Kecemasan',
            desc: 'Anda menunjukkan tanda kecemasan yang perlu diperhatikan.',
            img: 'image/hasil-kecemasan.png'
        },
        depresi: {
            title: 'Indikasi Depresi',
            desc: 'Hasil menunjukkan gejala depresi yang perlu perhatian lebih.',
            img: 'image/hasil-depresi.png'
        },
        ptsd: {
            title: 'Indikasi PTSD',
            desc: 'Terdapat indikasi stres pascatrauma.',
            img: 'image/hasil-ptsd.png'
        }
    };

    const level = getLevel(scores[category]);

    summary.innerHTML = `
        <h3>${data[category].title}</h3>
        <p>${data[category].desc}</p>
        <p><strong>Tingkat:</strong> ${level}</p>
        <small>*Hasil ini bukan diagnosis medis</small>
    `;

    visual.innerHTML = `
        <img src="${data[category].img}" alt="${category}">
    `;

    articleLink.href = `Artikel copy.html?category=${category}`;
}

function getLevel(score) {
    if (score <= 7) return "Ringan";
    if (score <= 15) return "Sedang";
    return "Berat";
}

function openSelfCare() {
    document.getElementById("selfCareModal").style.display = "flex";
}

function closeSelfCare() {
    document.getElementById("selfCareModal").style.display = "none";
}

// ... (kode JS lainnya tetap sama)

// Perbaikan untuk showResult() - Buat skor list lebih visual dan menarik
function showResult() {
    document.getElementById('testScreen').style.display = 'none';
    document.getElementById('resultScreen').style.display = 'flex';

    // Animasi grafik
    gsap.to("#bar-ptsd", { width: (scores.ptsd / 30) * 100 + "%", duration: 1, ease: "power2.out" });
    gsap.to("#bar-kecemasan", { width: (scores.kecemasan / 30) * 100 + "%", duration: 1, ease: "power2.out", delay: 0.2 });
    gsap.to("#bar-depresi", { width: (scores.depresi / 30) * 100 + "%", duration: 1, ease: "power2.out", delay: 0.4 });

    // Skor list dengan ikon dan deskripsi singkat yang menarik
    const scoreList = document.getElementById('scoreList');
    scoreList.innerHTML = `
        <div class="score-item">
            <i data-feather="alert-triangle"></i>
            <div>
                <p><strong>Kecemasan: ${scores.kecemasan}</strong>/30</p>
                <small>Gelombang pikiran yang perlu diredakan?</small>
            </div>
        </div>
        <div class="score-item">
            <i data-feather="frown"></i>
            <div>
                <p><strong>Depresi: ${scores.depresi}</strong>/30</p>
                <small>Hari mendung? Mari cari sinar matahari!</small>
            </div>
        </div>
        <div class="score-item">
            <i data-feather="zap"></i>
            <div>
                <p><strong>PTSD: ${scores.ptsd}</strong>/30</p>
                <small>Jejak masa lalu yang bisa kita obati bersama.</small>
            </div>
        </div>
    `;
    feather.replace(); // Refresh ikon

    const dominantCategory = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
    renderConclusion(dominantCategory);
}

// Fungsi renderConclusion dengan teks yang lebih menarik
function renderConclusion(category) {
    const summary = document.getElementById('resultSummary');
    const visual = document.getElementById('resultCategory');
    const articleLink = document.getElementById('articleLink');

    const data = {
        kecemasan: {
            title: 'Gelombang Kecemasan Datang! 🌊',
            desc: 'Wah, sepertinya ada sedikit gelombang kecemasan yang sedang mengunjungi pikiranmu. Jangan khawatir, ini kesempatan untuk belajar mengelola stres dan menemukan ketenangan. Coba teknik pernapasan atau jalan-jalan sebentar ya!',
            img: 'artikel/heal.jpg'
        },
        depresi: {
            title: 'Hari Sedikit Mendung? ☁️',
            desc: 'Hmm, hasilnya menunjukkan kamu mungkin sedang merasa sedikit down atau lelah. Ingat, kamu tidak sendirian—banyak orang melewati ini. Yuk, mulai dengan hal kecil seperti mendengarkan musik favorit atau berbagi cerita dengan teman. Kamu hebat!',
            img: 'artikel/heal.jpg'
        },
        ptsd: {
            title: 'Jejak Trauma yang Bisa Diatasi ⚡',
            desc: 'Tampaknya ada jejak stres pascatrauma yang perlu perhatian. Langkah kecil seperti journaling atau olahraga ringan bisa membantu. Kamu punya kekuatan untuk pulih—mari kita ambil langkah bersama menuju hari yang lebih cerah!',
            img: 'artikel/heal.jpg'
        }
    };

    const level = getLevel(scores[category]);

    summary.innerHTML = `
        <h3>${data[category].title}</h3>
        <p>${data[category].desc}</p>
        <p><strong>Tingkat:</strong> ${level}</p>
        <small>*Ini bukan diagnosis resmi, ya. Yuk konsultasi dengan ahli kesehatan mental untuk panduan yang tepat dan dukungan maksimal! 💪</small>
    `;

    visual.innerHTML = `
        <img src="${data[category].img}" alt="Ilustrasi untuk ${category} - Mari kita atasi bersama">
    `;

    articleLink.href = `Artikel copy.html?category=${category}`;
}

// Fungsi getLevel dengan analogi yang lebih menarik
function getLevel(score) {
    if (score <= 7) return "Ringan (Seperti angin sepoi-sepoi, mudah diatasi) 🌬️";
    if (score <= 15) return "Sedang (Perlu sedikit perhatian ekstra, seperti menyiram tanaman) 💧";
    return "Berat (Waktunya cari dukungan profesional, seperti memanggil tukang kebun ahli) 🌱";
}

// ... (fungsi lainnya tetap sama)
// Load awal
loadCategory();
feather.replace();
