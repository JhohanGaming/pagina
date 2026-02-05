// ===== VARIABLES GLOBALES =====
let isMenuOpen = false;
let currentSearchTerm = '';

// ===== DATOS DE JUEGOS =====
const gamesDatabase = {
    accion: [
        {
            id: 'call-of-duty',
            title: 'Call of Duty: Modern Warfare III',
            description: 'La entrega más épica de la saga de disparos',
            image: 'https://via.placeholder.com/300x400/6B46C1/FFFFFF?text=Call+of+Duty',
            rating: 8.5,
            genre: 'FPS',
            file: 'call-of-duty.html'
        },
        {
            id: 'battlefield',
            title: 'Battlefield 2042',
            description: 'Guerra multijugador a gran escala',
            image: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=Battlefield+2042',
            rating: 7.8,
            genre: 'FPS',
            file: 'battlefield.html'
        },
        {
            id: 'doom',
            title: 'DOOM Eternal',
            description: 'Demonios y destrucción en su máxima expresión',
            image: 'https://via.placeholder.com/300x400/EF4444/FFFFFF?text=DOOM+Eternal',
            rating: 9.0,
            genre: 'FPS',
            file: 'doom.html'
        },
        {
            id: 'halo',
            title: 'Halo Infinite',
            description: 'El regreso del Jefe Maestro',
            image: 'https://via.placeholder.com/300x400/10B981/FFFFFF?text=Halo+Infinite',
            rating: 8.2,
            genre: 'FPS',
            file: 'halo.html'
        },
        {
            id: 'gears',
            title: 'Gears of War 5',
            description: 'Combate táctico y visceral',
            image: 'https://via.placeholder.com/300x400/F59E0B/FFFFFF?text=Gears+of+War+5',
            rating: 8.0,
            genre: 'TPS',
            file: 'gears.html'
        },
        {
            id: 'fortnite',
            title: 'Fortnite',
            description: 'Battle Royale con construcción',
            image: 'https://via.placeholder.com/300x400/8B5CF6/FFFFFF?text=Fortnite',
            rating: 7.5,
            genre: 'Battle Royale',
            file: 'fortnite.html'
        },
        {
            id: 'apex',
            title: 'Apex Legends',
            description: 'Batalla real de héroes',
            image: 'https://via.placeholder.com/300x400/EC4899/FFFFFF?text=Apex+Legends',
            rating: 8.3,
            genre: 'Battle Royale',
            file: 'apex.html'
        },
        {
            id: 'valorant',
            title: 'Valorant',
            description: 'Táctico 5v5 con habilidades',
            image: 'https://via.placeholder.com/300x400/06B6D4/FFFFFF?text=Valorant',
            rating: 8.7,
            genre: 'FPS Táctico',
            file: 'valorant.html'
        },
        {
            id: 'overwatch',
            title: 'Overwatch 2',
            description: 'Heroes en combate de equipo',
            image: 'https://via.placeholder.com/300x400/F97316/FFFFFF?text=Overwatch+2',
            rating: 8.1,
            genre: 'Hero Shooter',
            file: 'overwatch.html'
        },
        {
            id: 'rainbow',
            title: 'Rainbow Six Siege',
            description: 'Táctica y destrucción',
            image: 'https://via.placeholder.com/300x400/84CC16/FFFFFF?text=Rainbow+Six+Siege',
            rating: 8.4,
            genre: 'FPS Táctico',
            file: 'rainbow.html'
        }
    ],
    aventura: [
        {
            id: 'zelda',
            title: 'The Legend of Zelda: Tears of the Kingdom',
            description: 'Una aventura épica en Hyrule',
            image: 'https://via.placeholder.com/300x400/10B981/FFFFFF?text=Zelda+Tears',
            rating: 9.5,
            genre: 'Aventura',
            file: 'zelda.html'
        },
        {
            id: 'god-of-war',
            title: 'God of War: Ragnarök',
            description: 'La saga nórdica llega a su fin',
            image: 'https://via.placeholder.com/300x400/DC2626/FFFFFF?text=God+of+War',
            rating: 9.3,
            genre: 'Acción-Aventura',
            file: 'god-of-war.html'
        },
        {
            id: 'horizon',
            title: 'Horizon Forbidden West',
            description: 'Explora un mundo post-apocalíptico',
            image: 'https://via.placeholder.com/300x400/F59E0B/FFFFFF?text=Horizon+West',
            rating: 8.8,
            genre: 'RPG',
            file: 'horizon.html'
        },
        {
            id: 'witcher',
            title: 'The Witcher 3: Wild Hunt',
            description: 'Caza monstruos en un mundo fantástico',
            image: 'https://via.placeholder.com/300x400/7C3AED/FFFFFF?text=Witcher+3',
            rating: 9.7,
            genre: 'RPG',
            file: 'witcher.html'
        },
        {
            id: 'red-dead',
            title: 'Red Dead Redemption 2',
            description: 'El salvaje oeste en su máxima expresión',
            image: 'https://via.placeholder.com/300x400/B91C1C/FFFFFF?text=RDR2',
            rating: 9.6,
            genre: 'Acción-Aventura',
            file: 'red-dead.html'
        },
        {
            id: 'assassin',
            title: "Assassin's Creed Valhalla",
            description: 'Conquista Inglaterra como vikingo',
            image: 'https://via.placeholder.com/300x400/1E40AF/FFFFFF?text=AC+Valhalla',
            rating: 8.2,
            genre: 'RPG',
            file: 'assassin.html'
        },
        {
            id: 'elden',
            title: 'Elden Ring',
            description: 'La nueva obra de FromSoftware',
            image: 'https://via.placeholder.com/300x400/991B1B/FFFFFF?text=Elden+Ring',
            rating: 9.4,
            genre: 'RPG',
            file: 'elden.html'
        },
        {
            id: 'uncharted',
            title: 'Uncharted: Legacy of Thieves',
            description: 'Aventuras cinematográficas',
            image: 'https://via.placeholder.com/300x400/0891B2/FFFFFF?text=Uncharted',
            rating: 8.6,
            genre: 'Acción-Aventura',
            file: 'uncharted.html'
        },
        {
            id: 'tomb-raider',
            title: 'Shadow of the Tomb Raider',
            description: 'La conclusión de la trilogía',
            image: 'https://via.placeholder.com/300x400/059669/FFFFFF?text=Tomb+Raider',
            rating: 8.1,
            genre: 'Acción-Aventura',
            file: 'tomb-raider.html'
        },
        {
            id: 'mass-effect',
            title: 'Mass Effect Legendary Edition',
            description: 'La saga espacial definitiva',
            image: 'https://via.placeholder.com/300x400/7C2D12/FFFFFF?text=Mass+Effect',
            rating: 9.0,
            genre: 'RPG',
            file: 'mass-effect.html'
        }
    ],
    deportes: [
        {
            id: 'fifa24',
            title: 'FIFA 24',
            description: 'El fútbol más realista',
            image: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=FIFA+24',
            rating: 8.5,
            genre: 'Fútbol',
            file: 'fifa24.html'
        },
        {
            id: 'nba2k24',
            title: 'NBA 2K24',
            description: 'Baloncesto profesional',
            image: 'https://via.placeholder.com/300x400/EF4444/FFFFFF?text=NBA+2K24',
            rating: 8.3,
            genre: 'Baloncesto',
            file: 'nba2k24.html'
        },
        {
            id: 'madden24',
            title: 'Madden NFL 24',
            description: 'Fútbol americano',
            image: 'https://via.placeholder.com/300x400/10B981/FFFFFF?text=Madden+24',
            rating: 7.9,
            genre: 'Fútbol Americano',
            file: 'madden24.html'
        },
        {
            id: 'mlb-show',
            title: 'MLB The Show 24',
            description: 'Béisbol profesional',
            image: 'https://via.placeholder.com/300x400/F59E0B/FFFFFF?text=MLB+Show+24',
            rating: 8.7,
            genre: 'Béisbol',
            file: 'mlb-show.html'
        },
        {
            id: 'nhl24',
            title: 'NHL 24',
            description: 'Hockey sobre hielo',
            image: 'https://via.placeholder.com/300x400/8B5CF6/FFFFFF?text=NHL+24',
            rating: 8.1,
            genre: 'Hockey',
            file: 'nhl24.html'
        },
        {
            id: 'ufc5',
            title: 'EA Sports UFC 5',
            description: 'Artes marciales mixtas',
            image: 'https://via.placeholder.com/300x400/EC4899/FFFFFF?text=UFC+5',
            rating: 8.0,
            genre: 'MMA',
            file: 'ufc5.html'
        },
        {
            id: 'wwe2k24',
            title: 'WWE 2K24',
            description: 'Lucha libre profesional',
            image: 'https://via.placeholder.com/300x400/06B6D4/FFFFFF?text=WWE+2K24',
            rating: 7.8,
            genre: 'Lucha Libre',
            file: 'wwe2k24.html'
        },
        {
            id: 'pga-tour',
            title: 'EA Sports PGA Tour',
            description: 'Golf profesional',
            image: 'https://via.placeholder.com/300x400/84CC16/FFFFFF?text=PGA+Tour',
            rating: 7.6,
            genre: 'Golf',
            file: 'pga-tour.html'
        },
        {
            id: 'tennis',
            title: 'TopSpin 2K25',
            description: 'Tenis profesional',
            image: 'https://via.placeholder.com/300x400/F97316/FFFFFF?text=TopSpin+2K25',
            rating: 7.7,
            genre: 'Tenis',
            file: 'tennis.html'
        },
        {
            id: 'rocket-league',
            title: 'Rocket League',
            description: 'Fútbol con coches',
            image: 'https://via.placeholder.com/300x400/DC2626/FFFFFF?text=Rocket+League',
            rating: 8.4,
            genre: 'Deportes',
            file: 'rocket-league.html'
        }
    ],
    carreras: [
        {
            id: 'forza-horizon',
            title: 'Forza Horizon 5',
            description: 'Carreras en México',
            image: 'https://via.placeholder.com/300x400/10B981/FFFFFF?text=Forza+Horizon+5',
            rating: 9.1,
            genre: 'Carreras',
            file: 'forza-horizon.html'
        },
        {
            id: 'gran-turismo',
            title: 'Gran Turismo 7',
            description: 'Simulación de carreras realista',
            image: 'https://via.placeholder.com/300x400/3B82F6/FFFFFF?text=Gran+Turismo+7',
            rating: 8.8,
            genre: 'Simulación',
            file: 'gran-turismo.html'
        },
        {
            id: 'need-for-speed',
            title: 'Need for Speed Unbound',
            description: 'Carreras ilegales y tuning',
            image: 'https://via.placeholder.com/300x400/EF4444/FFFFFF?text=NFS+Unbound',
            rating: 7.9,
            genre: 'Carreras',
            file: 'need-for-speed.html'
        },
        {
            id: 'f1-23',
            title: 'F1 23',
            description: 'Fórmula 1 oficial',
            image: 'https://via.placeholder.com/300x400/F59E0B/FFFFFF?text=F1+23',
            rating: 8.2,
            genre: 'Simulación',
            file: 'f1-23.html'
        },
        {
            id: 'wrc',
            title: 'WRC Generations',
            description: 'Rally mundial',
            image: 'https://via.placeholder.com/300x400/8B5CF6/FFFFFF?text=WRC+Generations',
            rating: 8.0,
            genre: 'Rally',
            file: 'wrc.html'
        },
        {
            id: 'assetto',
            title: 'Assetto Corsa Competizione',
            description: 'Simulación GT',
            image: 'https://via.placeholder.com/300x400/EC4899/FFFFFF?text=Assetto+Corsa',
            rating: 8.6,
            genre: 'Simulación',
            file: 'assetto.html'
        },
        {
            id: 'project-cars',
            title: 'Project Cars 3',
            description: 'Carreras variadas',
            image: 'https://via.placeholder.com/300x400/06B6D4/FFFFFF?text=Project+Cars+3',
            rating: 7.7,
            genre: 'Carreras',
            file: 'project-cars.html'
        },
        {
            id: 'dirt',
            title: 'Dirt 5',
            description: 'Off-road extremo',
            image: 'https://via.placeholder.com/300x400/84CC16/FFFFFF?text=Dirt+5',
            rating: 7.8,
            genre: 'Off-road',
            file: 'dirt.html'
        },
        {
            id: 'crew',
            title: 'The Crew Motorfest',
            description: 'Mundo abierto de carreras',
            image: 'https://via.placeholder.com/300x400/F97316/FFFFFF?text=Crew+Motorfest',
            rating: 7.5,
            genre: 'Mundo Abierto',
            file: 'crew.html'
        },
        {
            id: 'grid',
            title: 'Grid Legends',
            description: 'Carreras cinematográficas',
            image: 'https://via.placeholder.com/300x400/DC2626/FFFFFF?text=Grid+Legends',
            rating: 7.6,
            genre: 'Carreras',
            file: 'grid.html'
        }
    ],
    terror: [
        {
            id: 'resident8',
            title: 'Resident Evil 8: Village',
            description: 'Terror sobrenatural',
            image: 'https://via.placeholder.com/300x400/1F2937/FFFFFF?text=Resident+Evil+8',
            rating: 9.2,
            genre: 'Terror',
            file: 'resident8.html'
        },
        {
            id: 'dead-space',
            title: 'Dead Space Remake',
            description: 'Terror espacial',
            image: 'https://via.placeholder.com/300x400/7F1D1D/FFFFFF?text=Dead+Space',
            rating: 8.9,
            genre: 'Terror',
            file: 'dead-space.html'
        },
        {
            id: 'outlast',
            title: 'Outlast Trials',
            description: 'Terror psicológico',
            image: 'https://via.placeholder.com/300x400/991B1B/FFFFFF?text=Outlast+Trials',
            rating: 8.4,
            genre: 'Terror',
            file: 'outlast.html'
        },
        {
            id: 'amnesia',
            title: 'Amnesia: The Bunker',
            description: 'Terror y supervivencia',
            image: 'https://via.placeholder.com/300x400/1E3A8A/FFFFFF?text=Amnesia+Bunker',
            rating: 8.1,
            genre: 'Terror',
            file: 'amnesia.html'
        },
        {
            id: 'layers',
            title: 'Layers of Fear 2',
            description: 'Terror psicológico',
            image: 'https://via.placeholder.com/300x400/581C87/FFFFFF?text=Layers+of+Fear+2',
            rating: 7.8,
            genre: 'Terror',
            file: 'layers.html'
        },
        {
            id: 'little',
            title: 'Little Nightmares 2',
            description: 'Terror atmosférico',
            image: 'https://via.placeholder.com/300x400/14532D/FFFFFF?text=Little+Nightmares+2',
            rating: 8.3,
            genre: 'Terror',
            file: 'little.html'
        },
        {
            id: 'dark',
            title: 'Dark Pictures Anthology',
            description: 'Terror interactivo',
            image: 'https://via.placeholder.com/300x400/7C2D12/FFFFFF?text=Dark+Pictures',
            rating: 7.9,
            genre: 'Terror',
            file: 'dark.html'
        },
        {
            id: 'phasmophobia',
            title: 'Phasmophobia',
            description: 'Caza fantasmas',
            image: 'https://via.placeholder.com/300x400/1F2937/FFFFFF?text=Phasmophobia',
            rating: 8.5,
            genre: 'Terror',
            file: 'phasmophobia.html'
        },
        {
            id: 'friday',
            title: 'Friday the 13th',
            description: 'Terror de slasher',
            image: 'https://via.placeholder.com/300x400/991B1B/FFFFFF?text=Friday+13th',
            rating: 7.4,
            genre: 'Terror',
            file: 'friday.html'
        },
        {
            id: 'evil',
            title: 'Evil Dead: The Game',
            description: 'Terror y cooperación',
            image: 'https://via.placeholder.com/300x400/7F1D1D/FFFFFF?text=Evil+Dead',
            rating: 7.7,
            genre: 'Terror',
            file: 'evil.html'
        }
    ]
};

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    setupScrollEffects();
    setupAnimations();
    initializeSearch();
}

// ===== CONFIGURACIÓN DE EVENT LISTENERS =====
function setupEventListeners() {
    // Menú móvil
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Navegación suave
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Cerrar menú móvil al hacer click en enlace
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (isMenuOpen) {
                toggleMobileMenu();
            }
        });
    });

    // Búsqueda con Enter
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchGames();
            }
        });

        // Búsqueda en tiempo real
        searchInput.addEventListener('input', function(e) {
            if (e.target.value.length > 2) {
                performRealTimeSearch(e.target.value);
            } else {
                clearSearchResults();
            }
        });
    }

    // Click fuera de resultados de búsqueda
    document.addEventListener('click', function(e) {
        const searchContainer = document.querySelector('.search-container');
        if (searchContainer && !searchContainer.contains(e.target)) {
            clearSearchResults();
        }
    });
}

// ===== MENÚ MÓVIL =====
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    const navToggle = document.querySelector('.nav-toggle');
    
    if (navMenu && navToggle) {
        isMenuOpen = !isMenuOpen;
        navMenu.classList.toggle('active');
        
        // Animación del botón hamburguesa
        const spans = navToggle.querySelectorAll('span');
        if (isMenuOpen) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    }
}

// ===== EFECTOS DE SCROLL =====
function setupScrollEffects() {
    let lastScroll = 0;
    const navbar = document.querySelector('.navbar-main');
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Navbar transparente al hacer scroll
        if (navbar) {
            if (currentScroll > 100) {
                navbar.style.background = 'rgba(15, 23, 42, 0.98)';
                navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.3)';
            } else {
                navbar.style.background = 'rgba(15, 23, 42, 0.95)';
                navbar.style.boxShadow = 'none';
            }
        }
        
        lastScroll = currentScroll;
    });
}

// ===== ANIMACIONES =====
function setupAnimations() {
    // Animación de elementos al hacer scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observar elementos para animar
    document.querySelectorAll('.game-card, .category-card, .news-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// ===== BÚSQUEDA =====
function initializeSearch() {
    // Inicialización adicional si es necesario
}

function searchGames() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.trim().toLowerCase();
    
    if (!searchTerm) {
        showNotification('Por favor, ingresa un término de búsqueda');
        return;
    }
    
    const results = [];
    
    // Buscar en todas las categorías
    Object.keys(gamesDatabase).forEach(category => {
        gamesDatabase[category].forEach(game => {
            if (game.title.toLowerCase().includes(searchTerm) || 
                game.description.toLowerCase().includes(searchTerm)) {
                results.push({...game, category});
            }
        });
    });
    
    displaySearchResults(results, searchTerm);
}

function performRealTimeSearch(searchTerm) {
    const results = [];
    
    Object.keys(gamesDatabase).forEach(category => {
        gamesDatabase[category].forEach(game => {
            if (game.title.toLowerCase().includes(searchTerm.toLowerCase())) {
                results.push({...game, category});
            }
        });
    });
    
    displaySearchResults(results, searchTerm, true);
}

function displaySearchResults(results, searchTerm, isRealTime = false) {
    const searchResults = document.getElementById('searchResults');
    
    if (!searchResults) return;
    
    if (results.length === 0) {
        searchResults.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>No se encontraron juegos para "${searchTerm}"</p>
            </div>
        `;
        searchResults.style.display = 'block';
        return;
    }
    
    const resultsHTML = results.map(game => `
        <div class="search-result-item" onclick="window.location.href='juegos/${game.file}'">
            <div class="search-result-image">
                <img src="${game.image}" alt="${game.title}">
            </div>
            <div class="search-result-info">
                <h4>${highlightSearchTerm(game.title, searchTerm)}</h4>
                <p>${game.description}</p>
                <div class="search-result-meta">
                    <span class="category-tag">${game.category}</span>
                    <span class="rating">${game.rating} ⭐</span>
                </div>
            </div>
        </div>
    `).join('');
    
    searchResults.innerHTML = resultsHTML;
    searchResults.style.display = 'block';
    
    if (!isRealTime) {
        // Scroll a resultados si no es búsqueda en tiempo real
        searchResults.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

function highlightSearchTerm(text, searchTerm) {
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

function clearSearchResults() {
    const searchResults = document.getElementById('searchResults');
    if (searchResults) {
        searchResults.innerHTML = '';
        searchResults.style.display = 'none';
    }
}

// ===== UTILIDADES =====
function showNotification(message, type = 'info') {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Estilos
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'error' ? '#EF4444' : '#6B46C1'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ===== ANIMACIONES CSS =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .search-result-item {
        display: flex;
        gap: 1rem;
        padding: 1rem;
        background: var(--card-bg);
        border-radius: 10px;
        margin-bottom: 0.5rem;
        cursor: pointer;
        transition: all 0.3s ease;
        border: 1px solid rgba(139, 92, 246, 0.1);
    }
    
    .search-result-item:hover {
        background: rgba(139, 92, 246, 0.1);
        transform: translateX(5px);
    }
    
    .search-result-image {
        width: 60px;
        height: 80px;
        border-radius: 5px;
        overflow: hidden;
        flex-shrink: 0;
    }
    
    .search-result-image img {
        width: 100%;
        height: 100%;
        object-fit: cover;
    }
    
    .search-result-info h4 {
        margin-bottom: 0.3rem;
        color: var(--text-primary);
    }
    
    .search-result-info p {
        color: var(--text-secondary);
        font-size: 0.9rem;
        margin-bottom: 0.5rem;
    }
    
    .search-result-meta {
        display: flex;
        gap: 0.5rem;
        align-items: center;
    }
    
    .category-tag {
        background: rgba(139, 92, 246, 0.2);
        color: var(--accent-color);
        padding: 0.2rem 0.5rem;
        border-radius: 10px;
        font-size: 0.8rem;
    }
    
    .rating {
        color: #F59E0B;
        font-size: 0.9rem;
    }
    
    .no-results {
        text-align: center;
        padding: 2rem;
        color: var(--text-secondary);
    }
    
    .no-results i {
        font-size: 3rem;
        margin-bottom: 1rem;
        opacity: 0.5;
    }
    
    mark {
        background: var(--primary-color);
        color: white;
        padding: 0 2px;
        border-radius: 2px;
    }
`;
document.head.appendChild(style);

// ===== FUNCIONES PARA PÁGINAS DE CATEGORÍAS =====
function filterByGenre(genre) {
    // Actualizar botones activos
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === genre.toLowerCase() || 
            (genre === 'all' && btn.textContent === 'Todos')) {
            btn.classList.add('active');
        }
    });
    
    // Filtrar juegos (implementar según sea necesario)
    const gameCards = document.querySelectorAll('.game-card');
    gameCards.forEach(card => {
        if (genre === 'all') {
            card.style.display = 'block';
        } else {
            // Lógica de filtrado basada en los datos del juego
            const cardGenre = card.dataset.genre;
            card.style.display = cardGenre === genre ? 'block' : 'none';
        }
    });
}

// ===== FUNCIONES PARA PÁGINAS INDIVIDUALES DE JUEGOS =====
function initializeGamePage() {
    // Animación de entrada
    const gameElements = document.querySelectorAll('.game-header > *');
    gameElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        setTimeout(() => {
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 200);
    });
    
    // Parallax en imagen principal
    const mainImage = document.querySelector('.game-main-image');
    if (mainImage) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const parallax = mainImage.offsetTop;
            const speed = 0.5;
            
            if (scrolled < parallax + mainImage.offsetHeight) {
                mainImage.style.transform = `translateY(${scrolled * speed}px)`;
            }
        });
    }
}

// ===== DATOS COMPLETOS DE JUEGOS PARA MODAL =====
const gamesModalData = {
    cyberpunk2077: {
        title: 'Cyberpunk 2077',
        rating: 9.0,
        genres: ['RPG', 'Acción', 'Mundo Abierto'],
        description: 'Cyberpunk 2077 es un juego de rol de acción en mundo abierto ambientado en Night City, una megalópolis obsesionada con el poder, el glamour y la modificación corporal. Asumes el papel de V, un mercenario outlaw en busca de un implante único que es la clave para lograr la inmortalidad.',
        features: [
            'Mundo abierto masivo y detallado',
            'Sistema de personalización profundo',
            'Historia ramificada con múltiples finales',
            'Combate cuerpo a cuerpo y a distancia',
            'Sistema de hacking y ciberimplantes',
            'Gráficos de última generación',
            'Banda sonora inmersiva',
            'Modo foto avanzado'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i5-3570K',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 970',
                    'DirectX: Versión 12',
                    'Almacenamiento: 70 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i7-4790',
                    'Memoria: 16 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 1060 6GB',
                    'DirectX: Versión 12',
                    'Almacenamiento: 70 GB SSD'
                ]
            }
        },
        imageClass: 'game-cyberpunk',
        downloadUrl: 'https://www.gog.com/en/game/cyberpunk_2077',
        trailerUrl: 'https://www.youtube.com/watch?v=8X2kIfI6yA'
    },
    fifa24: {
        title: 'FIFA 24',
        rating: 8.5,
        genres: ['Deportes', 'Simulación', 'Fútbol'],
        description: 'FIFA 24 lleva la experiencia del fútbol a otro nivel con gráficos mejorados, jugabilidad más realista y una IA más inteligente. Disfruta de todos los equipos, ligas y jugadores oficiales en el juego de fútbol más completo del mercado.',
        features: [
            'Más de 19,000 jugadores licenciados',
            '700+ equipos y 30 ligas',
            'Motor HyperMotion2 mejorado',
            'Modo Carrera renovado',
            'FUT Ultimate Team',
            'Volta Football',
            'Gráficos 4K y 60fps',
            'Juego multijugador online'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i3-6100',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 660',
                    'DirectX: Versión 11',
                    'Almacenamiento: 50 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i5-3550',
                    'Memoria: 12 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 670',
                    'DirectX: Versión 12',
                    'Almacenamiento: 50 GB SSD'
                ]
            }
        },
        imageClass: 'game-fifa',
        downloadUrl: 'https://www.ea.com/games/fifa/fifa-24',
        trailerUrl: 'https://www.youtube.com/watch?v=ZLqI5lB5kQ'
    },
    resident8: {
        title: 'Resident Evil 8: Village',
        rating: 9.2,
        genres: ['Terror', 'Supervivencia', 'Acción'],
        description: 'Resident Evil Village es la octava entrega principal de la legendaria saga de terror. Ethan Winters regresa en una búsqueda desesperada por su hija secuestrada, llevándolo a un misterioso pueblo lleno de criaturas aterradoras y secretos oscuros.',
        features: [
            'Gráficos de nueva generación',
            'Atmosfera de terror inmersiva',
            'Combate intenso y visceral',
            'Enemigos variados y aterradores',
            'Historia cinematográfica',
            'Modo primera persona',
            'Jefes épicos',
            'Múltiples finales'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i5-7600',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 1050 Ti',
                    'DirectX: Versión 12',
                    'Almacenamiento: 60 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i7-8700',
                    'Memoria: 16 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 1070',
                    'DirectX: Versión 12',
                    'Almacenamiento: 60 GB SSD'
                ]
            }
        },
        imageClass: 'game-resident',
        downloadUrl: 'https://store.steampowered.com/app/1196590/Resident_Evil_Village/',
        trailerUrl: 'https://www.youtube.com/watch?v=KQ2Dq_e6jA'
    },
    minecraft: {
        title: 'Minecraft',
        rating: 9.3,
        genres: ['Sandbox', 'Supervivencia', 'Construcción'],
        description: 'Minecraft es un juego de sandbox que permite a los jugadores construir y explorar mundos generados proceduralmente. Con gráficos voxel únicos y libertad creativa ilimitada, es uno de los juegos más vendidos de todos los tiempos.',
        features: [
            'Mundo infinito generado proceduralmente',
            'Modo Creativo y Supervivencia',
            'Multijugador online y local',
            'Sistema de crafting extenso',
            'Mods y personalización',
            'Actualizaciones regulares',
            'Educational Edition disponible',
            'Cross-platform multiplayer'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 7 o superior',
                    'Procesador: Intel Core i3-3210',
                    'Memoria: 4 GB RAM',
                    'Gráficos: Intel HD Graphics 4000',
                    'Java: Versión 8',
                    'Almacenamiento: 1 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10',
                    'Procesador: Intel Core i5-4690',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce 700 Series',
                    'Java: Versión 8',
                    'Almacenamiento: 4 GB SSD'
                ]
            }
        },
        imageClass: 'game-minecraft',
        downloadUrl: 'https://www.minecraft.net/es-es/download',
        trailerUrl: 'https://www.youtube.com/watch?v=MmB9b5njOk'
    },
    gta5: {
        title: 'Grand Theft Auto V',
        rating: 9.5,
        genres: ['Acción', 'Mundo Abierto', 'Crimen'],
        description: 'GTA V te lleva a Los Santos, una reinterpretación del moderno sur de California. Sigue las historias de tres criminales diferentes cuyas vidas se entrelazan en una serie de robos y aventuras.',
        features: [
            'Mundo abierto masivo',
            'Tres protagonistas jugables',
            'GTA Online multijugador',
            'Gráficos de última generación',
            'Música licenciada extensiva',
            'Actividades secundarias variadas',
            'Modo historia cinematográfico',
            'Customización de vehículos'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i5-3470',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 660',
                    'DirectX: Versión 11',
                    'Almacenamiento: 72 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i7-4790',
                    'Memoria: 16 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 1060',
                    'DirectX: Versión 11',
                    'Almacenamiento: 72 GB SSD'
                ]
            }
        },
        imageClass: 'game-gta5',
        downloadUrl: 'https://store.rockstargames.com/game/buy-gta-v',
        trailerUrl: 'https://www.youtube.com/watch?v=QkkoHAzjnUs'
    },
    amongus: {
        title: 'Among Us',
        rating: 8.0,
        genres: ['Multijugador', 'Social', 'Deducción'],
        description: 'Among Us es un juego multijugador de deducción social donde los jugadores trabajan juntos para preparar su nave espacial, pero uno o más son impostores con el objetivo de sabotear y eliminar a la tripulación.',
        features: [
            'Multijugador 4-15 jugadores',
            'Modo local y online',
            'Varios mapas disponibles',
            'Customización de personajes',
            'Chat de texto y voz',
            'Moderación integrada',
            'Cross-platform play',
            'Actualizaciones gratuitas'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 7 SP1',
                    'Procesador: Intel Core i3-3220',
                    'Memoria: 4 GB RAM',
                    'Gráficos: Intel HD Graphics 4000',
                    'DirectX: Versión 11',
                    'Almacenamiento: 250 MB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10',
                    'Procesador: Intel Core i5-3470',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 660',
                    'DirectX: Versión 11',
                    'Almacenamiento: 1 GB disponibles'
                ]
            }
        },
        imageClass: 'game-amongus',
        downloadUrl: 'https://amongus.com/download',
        trailerUrl: 'https://www.youtube.com/watch?v=Y4Hp2U6pPQ'
    },
    fortnite: {
        title: 'Fortnite',
        rating: 7.5,
        genres: ['Battle Royale', 'Construcción', 'Gratis'],
        description: 'Fortnite es un juego battle royale gratuito donde 100 jugadores luchan por ser el último en pie. Combina combate con construcción única y eventos en vivo regulares.',
        features: [
            'Battle Royale 100 jugadores',
            'Sistema de construcción único',
            'Eventos en vivo y conciertos',
            'Cross-platform progression',
            'Modo Creativo',
            'Temporadas temáticas',
            'Colaboraciones con marcas',
            'Gratis para jugar'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 7/8/10 64-bit',
                    'Procesador: Intel Core i3-3225',
                    'Memoria: 4 GB RAM',
                    'Gráficos: Intel HD 4000',
                    'DirectX: Versión 11',
                    'Almacenamiento: 15 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i5-7300U',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 960',
                    'DirectX: Versión 11',
                    'Almacenamiento: 15 GB SSD'
                ]
            }
        },
        imageClass: 'game-fortnite',
        downloadUrl: 'https://www.epicgames.com/fortnite/en-US/download',
        trailerUrl: 'https://www.youtube.com/watch?v=41r1C2k2w8'
    },
    apex: {
        title: 'Apex Legends',
        rating: 8.3,
        genres: ['Battle Royale', 'Heroes', 'FPS'],
        description: 'Apex Legends es un battle royale gratuito basado en héroes donde equipos de tres jugadores compiten para ser los últimos en pie. Cada leyenda tiene habilidades únicas y un estilo de juego diferente.',
        features: [
            'Battle Royale 60 jugadores',
            'Sistema de héroes únicos',
            'Movimiento avanzado',
            'Ping system inteligente',
            'Respawn automático',
            'Cross-platform play',
            'Temporadas competitivas',
            'Gratis para jugar'
        ],
        requirements: {
            min: {
                title: 'Mínimos',
                icon: '💻',
                specs: [
                    'SO: Windows 7 64-bit',
                    'Procesador: Intel Core i3-6300',
                    'Memoria: 6 GB RAM',
                    'Gráficos: NVIDIA GeForce GT 640',
                    'DirectX: Versión 11',
                    'Almacenamiento: 22 GB disponibles'
                ]
            },
            recommended: {
                title: 'Recomendados',
                icon: '🎮',
                specs: [
                    'SO: Windows 10 64-bit',
                    'Procesador: Intel Core i5-3570K',
                    'Memoria: 8 GB RAM',
                    'Gráficos: NVIDIA GeForce GTX 970',
                    'DirectX: Versión 11',
                    'Almacenamiento: 22 GB SSD'
                ]
            }
        },
        imageClass: 'game-apex',
        downloadUrl: 'https://www.ea.com/games/apex-legends',
        trailerUrl: 'https://www.youtube.com/watch?v=sK9DmyB5Jg'
    }
};

// ===== FUNCIONES DEL MODAL =====
let currentGame = null;

function openGameModal(gameId) {
    const game = gamesModalData[gameId];
    if (!game) return;
    
    currentGame = game;
    const modal = document.getElementById('gameModal');
    
    // Actualizar contenido del modal
    document.getElementById('modalTitle').textContent = game.title;
    document.getElementById('modalDescription').textContent = game.description;
    
    // Actualizar imagen
    const imageContainer = document.getElementById('modalGameImage');
    imageContainer.innerHTML = `<div class="${game.imageClass}" style="width: 100%; height: 100%;"></div>`;
    
    // Actualizar meta información
    const metaContainer = document.getElementById('modalMeta');
    metaContainer.innerHTML = `
        <span class="modal-rating">${game.rating} ⭐</span>
        ${game.genres.map(genre => `<span class="modal-genre">${genre}</span>`).join('')}
    `;
    
    // Actualizar características
    const featuresContainer = document.getElementById('modalFeatures');
    featuresContainer.innerHTML = game.features.map(feature => `<li>${feature}</li>`).join('');
    
    // Actualizar requisitos
    const requirementsContainer = document.getElementById('modalRequirements');
    requirementsContainer.innerHTML = `
        <div class="requirement-box">
            <h4>${game.requirements.min.icon} ${game.requirements.min.title}</h4>
            <ul>
                ${game.requirements.min.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
        </div>
        <div class="requirement-box">
            <h4>${game.requirements.recommended.icon} ${game.requirements.recommended.title}</h4>
            <ul>
                ${game.requirements.recommended.specs.map(spec => `<li>${spec}</li>`).join('')}
            </ul>
        </div>
    `;
    
    // Mostrar modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeGameModal() {
    const modal = document.getElementById('gameModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
    currentGame = null;
}

function downloadGame() {
    if (!currentGame) return;
    
    const downloadBtn = document.querySelector('.btn-download');
    downloadBtn.classList.add('downloading');
    
    // Abrir la URL de descarga en una nueva pestaña
    setTimeout(() => {
        window.open(currentGame.downloadUrl, '_blank');
        downloadBtn.classList.remove('downloading');
        showNotification(`Descargando ${currentGame.title}...`, 'success');
        closeGameModal();
    }, 1500);
}

function watchTrailer() {
    if (!currentGame) return;
    // Abrir el tráiler en una nueva pestaña
    window.open(currentGame.trailerUrl, '_blank');
    showNotification(`Abriendo tráiler de ${currentGame.title}...`, 'info');
}

function addToWishlist() {
    if (!currentGame) return;
    showNotification(`${currentGame.title} añadido a tu lista de deseos`, 'success');
}

// ===== CERRAR MODAL CON ESCAPE Y CLICK FUERA =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeGameModal();
    }
});

document.addEventListener('click', function(e) {
    const modal = document.getElementById('gameModal');
    if (e.target === modal) {
        closeGameModal();
    }
});

// ===== EXPORTACIONES =====
window.PolancoGamer = {
    searchGames,
    filterByGenre,
    initializeGamePage,
    showNotification,
    gamesDatabase
};
