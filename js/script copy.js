// Toggle Class Active untuk menu
const navbarNav = document.querySelector('.navbar-nav');

//Ketika Menu di Klik
document.querySelector('#menu').onclick = () => {
    navbarNav.classList.toggle('active');
}
//Klik diluar elemen
const menu = document.querySelector('#menu');

// navbar transition
let tl = gsap.timeline();
tl.from(".navbar", {
    y:-150,
    opacity:0,
    duration:1.5,
    ease:"power2.out"
})

tl.from(".navbar-logo, .navbar-nav a", {
    y : -20,
    opacity: 0,
    stagger:0.2,
    ease:"back.out(1.7)"

})

gsap.from('.hero .content h1', { opacity: 0, y: 50, duration: 1, delay: 0.5 });
gsap.from('.hero .content p', { opacity: 0, y: 50, duration: 1, delay: 1 });

// Fungsi search dengan dropdown kategori untuk redirect ke artikel
document.addEventListener('DOMContentLoaded', function() {
    const searchForm = document.querySelector('.search-form');
    const searchBox = document.querySelector('#search-box');
    const searchButton = document.querySelector('#search-button');
    const dropdown = document.getElementById('search-dropdown');

    console.log('Search form (index):', searchForm); // Debugging

    // Kategori yang tersedia
    const availableCategories = ['kecemasan', 'ptsd', 'depresi'];

    function showDropdown(filteredCategories) {
        dropdown.innerHTML = '';
        if (filteredCategories.length > 0) {
            filteredCategories.forEach(category => {
                const item = document.createElement('div');
                item.className = 'dropdown-item';
                item.textContent = category.charAt(0).toUpperCase() + category.slice(1);
                item.addEventListener('click', () => selectCategory(category));
                dropdown.appendChild(item);
            });
            dropdown.style.display = 'block';
        } else {
            dropdown.style.display = 'none';
        }
    }

    function selectCategory(category) {
        console.log('Kategori dipilih di index:', category); // Debugging
        // Redirect ke artikel dengan kategori
        window.location.href = `artikel copy.html?category=${encodeURIComponent(category)}`;
        dropdown.style.display = 'none';
        searchBox.value = '';
        searchForm.classList.remove('active');
    }

    searchBox.addEventListener('input', function() {
        const query = searchBox.value.trim().toLowerCase();
        console.log('Query input di index:', query); // Debugging
        if (query) {
            const filtered = availableCategories.filter(cat => cat.includes(query));
            showDropdown(filtered);
        } else {
            dropdown.style.display = 'none';
        }
    });

searchButton.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation();
    searchForm.classList.toggle('active');

    if (searchForm.classList.contains('active')) {
        searchBox.focus();
    } else {
        dropdown.style.display = 'none';
        searchBox.value = '';
    }
});

document.addEventListener('click', function(e) {
    if (!searchForm.contains(e.target) && !searchButton.contains(e.target)) {
        searchForm.classList.remove('active');
        dropdown.style.display = 'none';
    }
});

    // Submit on Enter (opsional, tapi bisa redirect jika match)
    searchBox.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            const query = searchBox.value.trim().toLowerCase();
            if (availableCategories.includes(query)) {
                selectCategory(query);
            } else {
                alert('Kategori tidak ditemukan. Coba: Kecemasan, PTSD, atau Depresi.');
            }
        }
    });
});