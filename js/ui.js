export const elements = {
    themeToggle: document.getElementById('themeToggle'),
    searchInput: document.getElementById('searchInput'),
    searchBtn: document.getElementById('searchBtn'),
    filterBtns: document.querySelectorAll('.filter-btn'),
    categoryPills: document.getElementById('categoryPills'),
    imageGrid: document.getElementById('imageGrid'),
    loading: document.getElementById('loading'),
    loadMoreBtn: document.getElementById('loadMoreBtn'),
    
    // Modal
    modal: document.getElementById('lightboxModal'),
    modalImage: document.getElementById('modalImage'),
    modalAuthor: document.getElementById('modalAuthor'),
    downloadBtn: document.getElementById('downloadBtn'),
    closeModalBtn: document.getElementById('closeModal'),
    modalLoading: document.getElementById('modalLoading'),
    
    toast: document.getElementById('toast')
};

export const showLoading = () => elements.loading.classList.remove('hidden');
export const hideLoading = () => elements.loading.classList.add('hidden');

export const clearGrid = () => {
    elements.imageGrid.innerHTML = '';
};

export const renderWallpapers = (photos, append = false) => {
    if (!append) clearGrid();
    
    if (!photos || photos.length === 0) {
        if (!append) {
            elements.imageGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center;">No wallpapers found. Try another search.</p>';
        }
        return;
    }

    const fragment = document.createDocumentFragment();

    photos.forEach(photo => {
        const card = document.createElement('div');
        card.className = 'image-card';
        card.dataset.id = photo.id;
        
        // Use large for grid view to balance quality/speed
        const imgSrc = photo.src.large; 
        
        card.innerHTML = `
            <img src="${imgSrc}" alt="${photo.alt || 'Wallpaper'}" loading="lazy">
            <div class="card-overlay">
                <span class="card-author">${photo.photographer}</span>
                <button class="card-download-btn" aria-label="View High-Res" data-photo='${JSON.stringify(photo).replace(/'/g, "&#39;")}'>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                </button>
            </div>
        `;
        
        // Add click listener for the image card to open modal
        card.addEventListener('click', (e) => {
            // Prevent opening modal if download button is clicked directly
            if (!e.target.closest('.card-download-btn')) {
                openModal(photo);
            }
        });

        // Add listener for download button in card
        const btn = card.querySelector('.card-download-btn');
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            openModal(photo);
        });

        fragment.appendChild(card);
    });

    elements.imageGrid.appendChild(fragment);
    elements.loadMoreBtn.classList.remove('hidden');
};

export const openModal = (photo) => {
    elements.modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    
    elements.modalLoading.classList.remove('hidden');
    elements.modalImage.style.display = 'none';
    
    // Choose highest res based on orientation (original might be huge, use original)
    elements.modalImage.src = photo.src.original;
    elements.modalAuthor.textContent = photo.photographer;
    elements.downloadBtn.href = photo.src.original;
    
    elements.modalImage.onload = () => {
        elements.modalLoading.classList.add('hidden');
        elements.modalImage.style.display = 'block';
    };
};

export const closeModal = () => {
    elements.modal.classList.add('hidden');
    document.body.style.overflow = '';
};

export const showToast = (message) => {
    elements.toast.textContent = message;
    elements.toast.classList.remove('hidden');
    setTimeout(() => {
        elements.toast.classList.add('hidden');
    }, 3000);
};

export const toggleTheme = () => {
    const html = document.documentElement;
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
};

export const initTheme = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } // Default is dark in HTML
};
