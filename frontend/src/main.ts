interface Product {
    title: string;
    rating: string;
    numberOfReviews: string;
    imageUrl: string;
}

const keywordInput = document.getElementById('keywordInput') as HTMLInputElement | null;
const scrapeButton = document.getElementById('scrapeButton') as HTMLButtonElement | null;
const resultsContainer = document.getElementById('results') as HTMLDivElement | null;
const statusMessage = document.getElementById('statusMessage') as HTMLDivElement | null;

const BACKEND_URL = 'http://localhost:3000';

function showStatus(message: string, type: 'loading' | 'error' | 'info' = 'info'): void {
    if (statusMessage) {
        statusMessage.textContent = message;
        statusMessage.className = `status-message ${type}`;
    }
}

function clearStatus(): void {
    if (statusMessage) {
        statusMessage.textContent = '';
        statusMessage.className = 'status-message';
    }
}

function displayProduct(product: Product): void {
    if (!resultsContainer) {
        console.error('Results container not found!');
        return;
    }

    const productCard = document.createElement('div');
    productCard.className = 'product-card';

    const img = document.createElement('img');
    img.src = product.imageUrl || 'https://via.placeholder.com/150?text=No+Image';
    img.alt = product.title || 'Product Image';
    productCard.appendChild(img);

    const title = document.createElement('h3');
    title.textContent = product.title || 'No Title Available';
    productCard.appendChild(title);

    const rating = document.createElement('p');
    rating.innerHTML = `<strong>Rating:</strong> ${product.rating || 'N/A'}`;
    productCard.appendChild(rating);

    const reviews = document.createElement('p');
    reviews.innerHTML = `<strong>Reviews:</strong> ${product.numberOfReviews || 'N/A'}`;
    productCard.appendChild(reviews);

    resultsContainer.appendChild(productCard);
}

async function handleScrape(): Promise<void> {
    if (!keywordInput) {
        showStatus('Input field not found!', 'error');
        return;
    }
    const keyword = keywordInput.value.trim();

    if (!keyword) {
        showStatus('Please enter a keyword to search.', 'error');
        return;
    }

    if (!resultsContainer || !scrapeButton) {
        console.error('Missing required HTML elements.');
        showStatus('Application error: Missing UI elements.', 'error');
        return;
    }

    resultsContainer.innerHTML = '';
    showStatus('Scraping in progress... This might take a moment.', 'loading');
    scrapeButton.disabled = true;

    try {
        const response = await fetch(`${BACKEND_URL}/api/scrape?keyword=${encodeURIComponent(keyword)}`);

        if (!response.ok) {
            const errorData: { error?: string } = await response.json();
            throw new Error(errorData.error || `HTTP error! Status: ${response.status}`);
        }

        const products: Product[] = await response.json();

        clearStatus();

        if (products.length === 0) {
            resultsContainer.innerHTML = '<p class="placeholder">No products found for this keyword. Try a different one!</p>';
        } else {
            products.forEach(product => {
                displayProduct(product);
            });
        }

    } catch (error: any) {
        console.error('Error during scraping:', error);
        showStatus(`Error: ${error.message || 'Could not fetch products.'} Please try again.`, 'error');
        resultsContainer.innerHTML = '<p class="placeholder error">Failed to load products.</p>';
    } finally {
        scrapeButton.disabled = false;
    }
}

if (scrapeButton) {
    scrapeButton.addEventListener('click', handleScrape);
} else {
    console.error('Scrape button not found!');
}

if (keywordInput) {
    keywordInput.addEventListener('keypress', (event: KeyboardEvent) => {
        if (event.key === 'Enter') {
            handleScrape();
        }
    });
} else {
    console.error('Keyword input not found!');
}

if (resultsContainer) {
    resultsContainer.innerHTML = '<p class="placeholder">Enter a keyword and click "Scrape Amazon" to see products!</p>';
}