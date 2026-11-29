
let books = [

    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 299,
        category: "Fiction",
        image: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg"
    },

    {
        id: 2,
        title: "Clean Code",
        author: "Robert C. Martin",
        price: 450,
        category: "Technology",
        image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
    },

    {
        id: 3,
        title: "A Brief History of Time",
        author: "Stephen Hawking",
        price: 350,
        category: "Science",
        image: "https://covers.openlibrary.org/b/isbn/9780553380163-L.jpg"
    },

    {
        id: 4,
        title: "Atomic Habits",
        author: "James Clear",
        price: 399,
        category: "Business",
        image: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
    },

    {
        id: 5,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        price: 250,
        category: "Fiction",
        image: "https://covers.openlibrary.org/b/isbn/9780743273565-L.jpg"
    },

    {
        id: 6,
        title: "Introduction to Algorithms",
        author: "Thomas H. Cormen",
        price: 550,
        category: "Technology",
        image: "https://covers.openlibrary.org/b/isbn/9780262046305-L.jpg"
    }

];

let cart = [];


// Display books

function displayBooks() {

    let container = document.getElementById("book-container");

    let search = document.getElementById("search").value.toLowerCase();

    let category = document.getElementById("category").value;

    let filteredBooks = books.filter(book => {

        let matchesSearch =
            book.title.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search);

        let matchesCategory =
            category === "All" || book.category === category;

        return matchesSearch && matchesCategory;

    });

    container.innerHTML = "";

    if (filteredBooks.length === 0) {

        container.innerHTML = "<p>No books found!</p>";

        return;
    }

    filteredBooks.forEach(book => {

        container.innerHTML += `

            <article class="book-card">

                <img src="${book.image}" alt="${book.title}">

                <h3>${book.title}</h3>

                <p>Author: ${book.author}</p>

                <p>Category: ${book.category}</p>

                <p>Price: ₹${book.price}</p>

                <button onclick="addToCart(${book.id})">
                    Add to Cart
                </button>

            </article>

        `;

    });

}


// Add books to cart

function addToCart(id) {

    let book = books.find(item => item.id === id);

    let existingBook = cart.find(item => item.id === id);

    if (existingBook) {

        existingBook.quantity++;

    } else {

        cart.push({
            ...book,
            quantity: 1
        });

    }

    displayCart();

}


// Display cart

function displayCart() {

    let cartItems = document.getElementById("cart-items");

    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<p>Your cart is empty.</p>";

    }

    cart.forEach(book => {

        let itemTotal = book.price * book.quantity;

        total += itemTotal;

        cartItems.innerHTML += `

            <article class="cart-item">

                <span>${book.title}</span>

                <span>₹${book.price}</span>

                <span>Quantity: ${book.quantity}</span>

                <button onclick="removeBook(${book.id})">
                    Remove
                </button>

            </article>

        `;

    });

    document.getElementById("total").innerText = total;

}


// Remove books from cart

function removeBook(id) {

    cart = cart.filter(book => book.id !== id);

    displayCart();

}


// Place order

function placeOrder() {

    let message = document.getElementById("message");

    if (cart.length === 0) {

        message.innerText = "Your cart is empty!";

        return;
    }

    message.innerText = "Order placed successfully! Thank you for shopping.";

    cart = [];

    displayCart();

}


// Initial display

displayBooks();
