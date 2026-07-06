let products =[
    {
    name: "Laptop",
    price: 1200,
    category: "Tech",
    image: "./assets/images/aptop.png"
    },
    {
    name: "Phone",
    price: 800,
    category: "Tech",
    image: "./assets/images/phone.png"
    }
    ,
    {
    name: "T-Shirt",
    price: 25,
    category: "Clothes",
    image: "./assets/images/tshirt.png"
    }
    ,
    {
    name: "Shoes",
    price: 90,
    category: "Clothes",
    image: "./assets/images/shoes.png"
    }
    ,
    {
    name: "chair",
    price: 100,
    category: "Furniture",
    image: "./assets/images/chair.png"
    }
    ,
    {
    name: "table",
    price: 20,
    category: "Furniture",
    image: "./assets/images/table.png"
    }
    ,
    {
    name: "book",
    price: 20,
    category: "books",
    image: "./assets/images/book.png"
    }

]
localStorage.setItem("products" , JSON.stringify(products))
products = JSON.parse(localStorage.getItem("products"))
let tbody = document.querySelector("tbody")
let addProduct = document.querySelector("#addProduct")
let productName = document.querySelector("#name")
let productPrice = document.querySelector("#price")
let productCategory = document.querySelector("#category")
let productImage = document.querySelector("#image")


console.log(tbody)
console.log(products)
console.log(addProduct)

// read
function read() {
    tbody.innerHTML = ""
    products.forEach((product, index) => {
        tbody.innerHTML += `
        <tr>
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${product.category}</td>
            <td>
                <img src="${product.image}" >
            </td>
            <td>
                <button onclick="editProduct(${index})">Edit</button>
                <button onclick="deleteProduct(${index})">Delete</button>
            </td>
        </tr>
        `
    })
}
// creat

let editIndex = null;
function createProduct() {

    if (
        productName.value &&
        productPrice.value &&
        productCategory.value &&
        productImage.value
    ) {

        let newProduct = {
            name: productName.value,
            price: productPrice.value,
            category: productCategory.value,
            image: productImage.value
        }

        products.push(newProduct)
    }
}

// edit 
function editProduct(index) {
    productName.value = products[index].name
    productPrice.value = products[index].price
    productCategory.value = products[index].category
    productImage.value = products[index].image
    editIndex = index
}
function updateProduct() {
    products[editIndex].name = productName.value
    products[editIndex].price = productPrice.value
    products[editIndex].category = productCategory.value
    products[editIndex].image = productImage.value

    editIndex = null
}

addProduct.addEventListener("submit", (event) => {
    event.preventDefault();
    if (editIndex == null) {
        createProduct();
    } else {
        updateProduct();
    }
    localStorage.setItem("products", JSON.stringify(products))
    read()

    productName.value = ""
    productPrice.value = ""
    productCategory.value = ""
    productImage.value = ""
})
// delete
const deleteProduct = (index) => {
    products = products.filter((product, i) => {
        return i != index
    })

    localStorage.setItem("products", JSON.stringify(products))
    read()
}

read()