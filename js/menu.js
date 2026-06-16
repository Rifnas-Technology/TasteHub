document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');

    if (category) {
        const matchingBtn = document.querySelector(`.filter-card[data-filter="${category}"]`);
        if (matchingBtn) {
            matchingBtn.click();

            setTimeout(() => {
                const filterGrid = document.querySelector('.menu-filters-grid');
                if (filterGrid) {
                    filterGrid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }, 100);
        }
    }
});