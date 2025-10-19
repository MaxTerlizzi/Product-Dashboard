// Step 3: fetchProductsThen using fetch and .then()
function fetchProductsThen() {
  fetch('https://www.course-api.com/javascript-store-products')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      data.forEach(product => {
        console.log(product.name);
      });
    })
    .catch((error) => {
      console.error('Fetch error:', error);
    });
}

// Step 4: fetchProductsAsync using async/await and try/catch
async function fetchProductsAsync() {
  try {
    const response = await fetch('https://www.course-api.com/javascript-store-products');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const products = await response.json();
    displayProducts(products);
  } catch (error) {
    handleError(error);
  }
}
function displayProducts(products) {
  const container = document.getElementById('product-container');
  container.innerHTML = ''; // Clear container

  products.slice(0, 5).forEach(product => {
    const card = document.createElement('div');
    card.className = 'product-card';

    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}" />
      <h2>${product.name}</h2>
      <p>$${product.price / 100}</p>
    `;

    container.appendChild(card);
  });
}
function handleError(error) {
  console.error('An error occurred:', error.message);
}
fetchProductsThen();
fetchProductsAsync();
