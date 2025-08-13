document.addEventListener('DOMContentLoaded', function() {
    // Datos de ejemplo para los productos
    const products = [
        {
            id: 1,
            name: "Game of Spades Wildcard",
            brand: "Jo Milano",
            price: 95000,
            gender: "hombre",
            image: "perfume1.jpg",
            notes: {
                top: "azafrán de almendras amargas",
                heart: " jazmín egipcio, cedro",
                base: "ámbar gris, notas amaderadas, almizcle"
            }
        },
        {
            id: 2,
            name: "212 VIP",
            brand: "Carolina Herrera",
            price: 75000,
            gender: "mujer",
            image: "perfume2.jpg",
            notes: {
                top: "maracuyá, bergamota",
                heart: "gardenia, ron acorde",
                base: "benjuí, almizcle"
            }
        },
        {
            id: 3,
            name: "Valentino Uomo Intense",
            brand: "Valentino",
            price: 70000,
            gender: "hombre",
            image: "perfume3.jpg",
            notes: {
                top: "salvia, mandarina",
                heart: " iris absoluto, haba tonka",
                base: "cuero negro, vainilla"
            }
        },
        {
            id: 4,
            name: "Can Can",
            brand: "Paris Hilton",
            price: 65000,
            gender: "mujer",
            image: "perfume4.jpg",
            notes: {
                top: "Nctarina, grosellas negras, clementina",
                heart: "Orquídea silvestre, flor de azahar del naranjo",
                base: "Ambar, almizcle, notas amaderadas"
            }
        },
        {
            id: 5,
            name: "Bleu de Chanel",
            brand: "Chanel",
            price: 70000,
            gender: "hombre",
            image: "perfume5.jpg",
            notes: {
                top: "toronja (pomelo), limón (lima ácida), menta, pimienta rosa, bergamota, aldehídos",
                heart: "jengibre, jazmín, nuez moscada, melón",
                base: "incienso, ámbar, cedro, sándalo, pachulí, ládano, Amberwood"
            }
        },
        {
            id: 6,
            name: "Original Santal",
            brand: "Creed",
            price: 70000,
            gender: "hombre",
            image: "perfume6.jpg",
            notes: {
                top: "sándalo, canela, bayas de enebro",
                heart: "lavanda, jengibre, romero, petit grain",
                base: "vainilla, haba tonka"
            }
        },
        {
            id: 7,
            name: "Scandal",
            brand: "Jean Paul Gaultier",
            price: 75000,
            gender: "mujer",
            image: "perfume7.jpg",
            notes: {
                top: "naranja sanguina, mandarina",
                heart: "miel, gardenia, flor de azahar del naranjo, jazmín, durazno (melocotón)",
                base: "cera de abeja, caramelo, pachulí, regaliz"
            }
        },
        {
            id: 8,
            name: "Yara Candy",
            brand: "Lattafa",
            price: 75000,
            gender: "mujer",
            image: "perfume8.jpg",
            notes: {
                top: "grosellas negras, Mandarina verde",
                heart: "Strawberry Fizz Candy, gardenia",
                base: "vainilla, ámbar, sándalo, almizcle"
            }
        },
        {
            id: 9,
            name: "Heiress",
            brand: "Paris Hilton",
            price: 65000,
            gender: "mujer",
            image: "perfume9.jpg",
            notes: {
                top: "champaña, maracuyá (fruta de la pasión), durazno (melocotón), naranja, mimosa",
                heart: "granadina, flor de tiaré, ylang-ylang, madreselva, jazmín de estrella",
                base: "haba tonka, hojas de violeta, maderas blancas"
            }
        },
        {
            id: 10,
            name: "Good Girl",
            brand: "Carolina Herrera",
            price: 70000,
            gender: "mujer",
            image: "perfume10.jpg",
            notes: {
                top: "almendra, café, bergamota, limón (lima ácida)",
                heart: "nardos, jazmín sambac (sampaguita), flor de azahar del naranjo, raíz de lirio, rosa de Bulgaria (rosa Damascena de Bulgaria)",
                base: "haba tonka, cacao, vainilla, praliné, sándalo, almizcle, ámbar, madera de cachemira, pachulí, canela, cedro"
            }
        },
        {
            id: 11,
            name: "9 AM Dive",
            brand: "Afnan",
            price: 75000,
            gender: "hombre",
            image: "perfume11.jpg",
            notes: {
                top: "menta, limón (lima ácida), pimienta rosa, grosellas negras",
                heart: "manzana, incienso, cedro",
                base: "pachulí, jengibre, jazmín, sándalo"
            }
        },
        {
            id: 12,
            name: "Onyx",
            brand: "Bharara",
            price: 95000,
            gender: "hombre",
            image: "perfume12.jpg",
            notes: {
                top: "bergamota, flores, cilantro",
                heart: "manzana, ambroxan, vainilla",
                base: "haba tonka, ámbar gris, notas amaderadas"
            }
        },
        {
            id: 13,
            name: "Bleecker Street",
            brand: "Bond No 9",
            price: 100000,
            gender: "mujer",
            image: "perfume13.jpg",
            notes: {
                top: "hojas de violeta, moras azules, casis (grosellero negro), tomillo",
                heart: "cedro, jazmín, canela",
                base: "musgo de roble, gamuza, pachulí, ámbar, vainilla, caramelo"
            }
        },
        {
            id: 14,
            name: "Acqua Di Gio",
            brand: "Giorgio Armani",
            price: 65000,
            gender: "hombre",
            image: "perfume14.jpg",
            notes: {
                top: "bergamota, limón",
                heart: "romero, lavanda",
                base: "almizcle, ámbar, cedro"
            }
        }
    ];

    // Obtener todas las marcas únicas para el filtro
    const brands = [...new Set(products.map(product => product.brand))];
    const brandFilter = document.getElementById('brand-filter');
    
    // Llenar el filtro de marcas
    brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand.toLowerCase().replace(/\s+/g, '-');
        option.textContent = brand;
        brandFilter.appendChild(option);
    });

    // Mostrar todos los productos al cargar la página
    displayProducts(products);

    // Función para mostrar productos
    function displayProducts(productsToDisplay) {
        const productsContainer = document.getElementById('products-container');
        productsContainer.innerHTML = '';

        if (productsToDisplay.length === 0) {
            productsContainer.innerHTML = '<p class="no-results">No se encontraron productos que coincidan con tu búsqueda.</p>';
            return;
        }

        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            
            productCard.innerHTML = `
                <div class="product-image">
                    <img src="./assets/images/${product.image}" alt="${product.name}">
                    <span class="product-gender">${product.gender.charAt(0).toUpperCase() + product.gender.slice(1)}</span>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-brand">${product.brand}</p>
                    <p class="product-price">$${product.price.toFixed(0)}</p>
                </div>
                <div class="olfactory-pyramid">
                    <div class="olfactory-notes">
                        <h4>Notas de Salida</h4>
                        <p>${product.notes.top}</p>
                    </div>
                    <div class="olfactory-notes">
                        <h4>Notas de Corazón</h4>
                        <p>${product.notes.heart}</p>
                    </div>
                    <div class="olfactory-notes">
                        <h4>Notas de Base</h4>
                        <p>${product.notes.base}</p>
                    </div>
                </div>
            `;
            
            productsContainer.appendChild(productCard);
        });
    }

    // Función para filtrar productos
    function filterProducts() {
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const genderFilter = document.getElementById('gender-filter').value;
        const brandFilterValue = document.getElementById('brand-filter').value.toLowerCase();
        
        const filteredProducts = products.filter(product => {
            const matchesSearch = product.name.toLowerCase().includes(searchTerm) || 
                                product.brand.toLowerCase().includes(searchTerm);
            
            const matchesGender = genderFilter === 'all' || product.gender === genderFilter;
            
            const matchesBrand = brandFilterValue === 'all' || 
                               product.brand.toLowerCase().replace(/\s+/g, '-') === brandFilterValue;
            
            return matchesSearch && matchesGender && matchesBrand;
        });
        
        displayProducts(filteredProducts);
    }

    // Event listeners para los filtros
    document.getElementById('search-input').addEventListener('input', filterProducts);
    document.getElementById('search-btn').addEventListener('click', filterProducts);
    document.getElementById('gender-filter').addEventListener('change', filterProducts);
    document.getElementById('brand-filter').addEventListener('change', filterProducts);

    // Efecto de scroll suave para los enlaces
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Ajuste para el header fijo
                    behavior: 'smooth'
                });
            }
        });
    });
});