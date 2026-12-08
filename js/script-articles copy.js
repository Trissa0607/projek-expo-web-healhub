// Variabel global untuk filter, pagination, dan search
let currentPage = 1;
const itemsPerPage = 6;
let filteredBoxes = [];
const boxes = document.querySelectorAll('.box');
const articleRow = document.getElementById('article-row');
const pageNumbers = document.getElementById('page-numbers');
const prevBtn = document.getElementById('prev-page');
const nextBtn = document.getElementById('next-page');

// Fungsi untuk sort box berdasarkan kategori (abjad)
function sortBoxes(boxesArray) {
    return boxesArray.sort((a, b) => {
        const catA = a.getAttribute('data-category');
        const catB = b.getAttribute('data-category');
        return catA.localeCompare(catB);
    });
}

// Fungsi untuk filter box
function filterBoxes(category) {
    filteredBoxes = Array.from(boxes).filter(box => {
        return category === 'all' || box.getAttribute('data-category') === category;
    });
    filteredBoxes = sortBoxes(filteredBoxes);
    currentPage = 1;
    renderPage();
}

// Fungsi untuk render halaman (pagination)
function renderPage() {
    boxes.forEach(box => box.classList.add('hidden'));
    const totalPages = Math.ceil(filteredBoxes.length / itemsPerPage);
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const visibleBoxes = filteredBoxes.slice(start, end);
    visibleBoxes.forEach(box => box.classList.remove('hidden'));
    updatePagination(totalPages);
}

// Fungsi untuk update pagination UI
function updatePagination(totalPages) {
    pageNumbers.innerHTML = '';
    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.textContent = i;
        btn.classList.toggle('active', i === currentPage);
        btn.addEventListener('click', () => {
            currentPage = i;
            renderPage();
        });
        pageNumbers.appendChild(btn);
    }
    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = currentPage === totalPages || totalPages === 0;
    if (filteredBoxes.length === 0) {
        articleRow.innerHTML = '<p style="text-align: center; width: 100%;">Tidak ada artikel yang cocok dengan kategori ini.</p>';
    } else {
        articleRow.innerHTML = '';
        boxes.forEach(box => articleRow.appendChild(box));
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Filter dan Pagination
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-filter');
            filterBoxes(category);
        });
        // INIT pertama kali halaman dibuka
    filterBoxes('all');

        
    });

    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderPage();
        }
    });

    nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredBoxes.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderPage();
        }
    });

    // Modal Functionality
    const modal = document.getElementById('article-modal');
    const modalOverlay = document.querySelector('.modal-overlay');
    const modalClose = document.querySelector('.modal-close');
    const modalCategoryTag = document.querySelector('.modal-category-tag');
    const modalImage = document.querySelector('.modal-image');
    const modalTitle = document.querySelector('.modal-title');
    const modalDescription = document.querySelector('.modal-description');

    function openModal(box) {
        const category = box.getAttribute('data-category');
        const imageSrc = box.querySelector('.image-box').src;
        const title = box.querySelector('.title').textContent;
        const shortDesc = box.querySelector('p').textContent;
        const fullDesc = box.getAttribute('data-full-description') || shortDesc;
        modalCategoryTag.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        modalImage.src = imageSrc;
        modalImage.alt = box.querySelector('.image-box').alt;
        modalTitle.textContent = title;
        modalDescription.textContent = fullDesc;
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    boxes.forEach(box => {
        box.addEventListener('click', function(e) {
            e.preventDefault();
            openModal(this);
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            closeModal();
        }
    });

// Search dengan dropdown kategori
const searchForm = document.querySelector('.search-form');
const searchBox = document.querySelector('#search-box');
const searchButton = document.querySelector('#search-button');
const dropdown = document.getElementById('search-dropdown');

console.log('Search form:', searchForm); // Debugging: pastikan element ditemukan
console.log('Search button:', searchButton); // Debugging

// Ambil kategori unik dari box
const categories = [...new Set(Array.from(boxes).map(box => box.getAttribute('data-category').toLowerCase()))];
console.log('Kategori unik:', categories); // Debugging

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
    console.log('Kategori dipilih:', category); // Debugging
    // Filter box ke kategori yang dipilih
    filterBoxes(category); // Update filteredBoxes dan render halaman 1
    // Cari box pertama yang matching (setelah filter)
    const matchingBox = Array.from(boxes).find(box => box.getAttribute('data-category').toLowerCase() === category && !box.classList.contains('hidden'));
    if (matchingBox) {
        console.log('Box ditemukan dan terlihat:', matchingBox); // Debugging
        matchingBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
        matchingBox.style.boxShadow = '0 0 20px var(--accent)';
        setTimeout(() => matchingBox.style.boxShadow = '', 2000);
    } else {
        console.log('Box tidak ditemukan atau tersembunyi untuk kategori:', category); // Debugging
        // Fallback: Cari tanpa filter hidden
        const fallbackBox = Array.from(boxes).find(box => box.getAttribute('data-category').toLowerCase() === category);
        if (fallbackBox) {
            fallbackBox.classList.remove('hidden'); // Paksa tampilkan
            fallbackBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            console.log('Fallback: Box dipaksa tampilkan dan scroll');
        }
    }
    dropdown.style.display = 'none';
    searchBox.value = '';
    searchForm.classList.remove('active');
}
searchBox.addEventListener('input', function() {
    const query = searchBox.value.trim().toLowerCase();
    console.log('Query input:', query); // Debugging
    if (query) {
        const filtered = categories.filter(cat => cat.includes(query));
        showDropdown(filtered);
    } else {
        dropdown.style.display = 'none';
    }
});

searchButton.addEventListener('click', function(e) {
    e.preventDefault();
    e.stopPropagation(); // ⬅️ penting
    searchForm.classList.toggle('active');

    if (searchForm.classList.contains('active')) {
        searchBox.focus();
    } else {
        dropdown.style.display = 'none';
        searchBox.value = '';
    }
});


document.addEventListener('click', function(e) {
    if (
        !searchForm.contains(e.target) &&
        !searchButton.contains(e.target)
    ) {
        dropdown.style.display = 'none';
        searchForm.classList.remove('active');
    }
});


// Jika ada query kategori dari URL
const urlParams = new URLSearchParams(window.location.search);
const categoryQuery = urlParams.get('category');
if (categoryQuery) {
    selectCategory(categoryQuery.toLowerCase());
}
});