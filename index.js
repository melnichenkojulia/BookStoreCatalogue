const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const books = document.querySelectorAll('.book-card');

function filterBooks() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;

    books.forEach(book => {
        const title = book.querySelector('h2').textContent.toLowerCase();
        const category = book.dataset.category;

        const matchesSearch = title.includes(searchText);
        const matchesCategory =
            selectedCategory === 'all' ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            book.style.display = 'block';
        } else {
            book.style.display = 'none';
        }
    });
}

searchInput.addEventListener('input', filterBooks);
categoryFilter.addEventListener('change', filterBooks);

document.querySelectorAll('.details-btn').forEach(button => {
    button.addEventListener('click', () => {
        alert('Book details feature coming soon!');
    });
});