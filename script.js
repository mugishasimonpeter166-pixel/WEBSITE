
//This is to open and close the navigation menu on small screens.
const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
        navigation.classList.toggle("show");

        if (navigation.classList.contains("show")) {
            menuButton.setAttribute("aria-expanded", "true");
        } else {
            menuButton.setAttribute("aria-expanded", "false");
        }
    });
}

// this is still under development because it requires a database and a server which i don't know yet . it helps to Search and filter the products page.
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".catalogue-card");
const noProducts = document.getElementById("noProducts");

let selectedCategory = "all";

function showProducts() {
    if (!searchInput || productCards.length === 0) {
        return;
    }

    const searchWord = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    productCards.forEach(function (card) {
        const productName = card.dataset.name;
        const productCategory = card.dataset.category;

        const matchesSearch = productName.includes(searchWord);
        const matchesCategory = selectedCategory === "all" ||
                                productCategory === selectedCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
            visibleCount++;
        } else {
            card.style.display = "none";
        }
    });

    if (noProducts) {
        noProducts.hidden = visibleCount !== 0;
    }
}

if (searchButton) {
    searchButton.addEventListener("click", showProducts);
}

if (searchInput) {
    searchInput.addEventListener("input", showProducts);
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        filterButtons.forEach(function (item) {
            item.classList.remove("active");
        });

        button.classList.add("active");
        selectedCategory = button.dataset.category;
        showProducts();
    });
});

// This is only a front-end demonstration, not a real login system because it also requires a database and a server which i will up data later in the next semester.
const loginForm = document.getElementById("loginForm");
const loginMessage = document.getElementById("loginMessage");

if (loginForm) {
    loginForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        if (email === "" || password === "") {
            loginMessage.textContent = "Please enter your email and password.";
        } else {
            loginMessage.textContent = "This login page is a design demonstration. Contact us for assistance.";
        }
    });
}


// This help in Recommending  a product category based on what the customer selects. it is also still under development
const farmNeed = document.getElementById("farmNeed");
const recommendButton = document.getElementById("recommendButton");
const farmResult = document.getElementById("farmResult");
const farmLink = document.getElementById("farmLink");

if (recommendButton) {
    recommendButton.addEventListener("click", function () {
        const need = farmNeed.value;
        let recommendation = "";

        if (need === "seeds") {
            recommendation = "You should explore our seeds category.";
        } else if (need === "fertilizers") {
            recommendation = "You should explore our fertilisers category.";
        } else if (need === "crop-care") {
            recommendation = "You should explore our crop care products.";
        } else if (need === "tools") {
            recommendation = "You should explore our farm tools.";
        } else {
            recommendation = "Please choose what you need first.";
        }

        farmResult.textContent = recommendation;

        if (need === "") {
            farmLink.hidden = true;
        } else {
            farmLink.hidden = false;
        }
    });
}

