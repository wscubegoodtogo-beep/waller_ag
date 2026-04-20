import { fetchWallpapers } from './api.js';
import { elements, renderWallpapers, showLoading, hideLoading, showToast, toggleTheme, initTheme, closeModal } from './ui.js';

let state = {
    query: '',
    page: 1,
    orientation: '', // '', 'landscape', 'portrait'
    isLoading: false
};

const loadWallpapers = async (append = false) => {
    if (state.isLoading) return;
    state.isLoading = true;
    
    if (!append) showLoading();
    else {
        elements.loadMoreBtn.textContent = 'Loading...';
        elements.loadMoreBtn.disabled = true;
    }

    try {
        const data = await fetchWallpapers(state.query, state.page, state.orientation);
        renderWallpapers(data.photos, append);
        
        // Hide load more if no more results
        if (!data.photos || data.photos.length === 0 || data.photos.length < 20) {
            elements.loadMoreBtn.classList.add('hidden');
        }
    } catch (error) {
        showToast('Failed to connect to the gallery. Try again later.');
        elements.loadMoreBtn.classList.add('hidden');
    } finally {
        state.isLoading = false;
        hideLoading();
        elements.loadMoreBtn.textContent = 'Load More';
        elements.loadMoreBtn.disabled = false;
    }
};

const handleSearch = () => {
    const val = elements.searchInput.value.trim();
    if (val !== state.query) {
        state.query = val;
        state.page = 1;
        loadWallpapers(false);
    }
};

const handleFilterChange = (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    
    elements.filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    const orientation = btn.dataset.orientation;
    if (state.orientation !== orientation) {
        state.orientation = orientation;
        state.page = 1;
        loadWallpapers(false);
    }
};

const handlePillClick = (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    
    const query = pill.dataset.query;
    elements.searchInput.value = query;
    state.query = query;
    state.page = 1;
    loadWallpapers(false);
};

const setupEventListeners = () => {
    // Theme toggle
    elements.themeToggle.addEventListener('click', toggleTheme);
    
    // Search
    elements.searchBtn.addEventListener('click', handleSearch);
    elements.searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });
    
    // Filter & Pills
    document.querySelector('.filter-tabs').addEventListener('click', handleFilterChange);
    elements.categoryPills.addEventListener('click', handlePillClick);
    
    // Load More
    elements.loadMoreBtn.addEventListener('click', () => {
        state.page += 1;
        loadWallpapers(true);
    });
    
    // Modal
    elements.closeModalBtn.addEventListener('click', closeModal);
    elements.modal.addEventListener('click', (e) => {
        if (e.target === elements.modal || e.target.classList.contains('modal-backdrop')) {
            closeModal();
        }
    });

    // Close Modal on Escape Key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
};

// Initialization
const init = () => {
    initTheme();
    setupEventListeners();
    loadWallpapers(); // Initial load
    
    // Register Service Worker for PWA
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                })
                .catch(err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
};

document.addEventListener('DOMContentLoaded', init);
