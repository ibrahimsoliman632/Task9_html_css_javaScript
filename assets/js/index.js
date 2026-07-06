let products = JSON.parse(localStorage.getItem("products")) || []

let productsSection = document.querySelector("#products")
let searchInput = document.querySelector("#searchInput")
let categoryFilter = document.querySelector("#categoryFilter")
let sortFilter = document.querySelector("#sortFilter")

// read 
function read(productsList) {
    productsSection.innerHTML = ""
    productsList.forEach(product => {
        productsSection.innerHTML += `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p class="price">$${product.price}</p>
            <span class="category">${product.category}</span>
        </div>
        `
    })
}

// search 
searchInput.addEventListener("input", () => {
    let searchValue = searchInput.value.toLowerCase()
    let filteredProducts = products.filter(product => {
        return product.name.toLowerCase().includes(searchValue);
    })
    read(filteredProducts)
})

products.forEach(product => {
    categoryFilter.innerHTML += `
        <option value="${product.category}">
            ${product.category}
        </option>
    `
})

// filter catagory
categoryFilter.addEventListener("change", () => {
    let categoryValue = categoryFilter.value
    if (categoryValue == "all") {
        read(products);
    } else {
        let filteredProducts = products.filter(product => {
            return product.category == categoryValue
        })
        read(filteredProducts)
    }
})

// filter sort 
sortFilter.addEventListener("change", () => {

    let sortedProducts = [...products]
    if (sortFilter.value == "asc") {
        sortedProducts.sort((a, b) => {
            return a.price - b.price
        });
    } else if (sortFilter.value == "desc") {
        sortedProducts.sort((a, b) => {
            return b.price - a.price
        })
    }
    read(sortedProducts)
})
read(products)
