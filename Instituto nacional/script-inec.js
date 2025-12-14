// script.js
document.addEventListener('DOMContentLoaded', function() {
    // Variables globales
    let currentFontSize = 16;
    const html = document.documentElement;
    
    // 1. Control del menú móvil
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const body = document.body;
    
    if (mobileMenuToggle && mobileNav) {
        mobileMenuToggle.addEventListener('click', function() {
            const isActive = mobileNav.classList.contains('active');
            
            // Toggle menu
            mobileNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            body.style.overflow = isActive ? 'auto' : 'hidden';
            
            // Actualizar ARIA
            const expanded = !isActive;
            mobileMenuToggle.setAttribute('aria-expanded', expanded);
            mobileNav.setAttribute('aria-hidden', !expanded);
            
            // Generar contenido del menú móvil
            if (expanded) {
                generateMobileMenu();
            }
        });
        
        // Cerrar menú al hacer clic en overlay
        mobileNav.addEventListener('click', function(e) {
            if (e.target === mobileNav) {
                closeMobileMenu();
            }
        });
        
        // Cerrar con Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
                closeMobileMenu();
            }
        });
        
        function closeMobileMenu() {
            mobileNav.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            body.style.overflow = 'auto';
            mobileMenuToggle.setAttribute('aria-expanded', 'false');
            mobileNav.setAttribute('aria-hidden', 'true');
        }
        
        function generateMobileMenu() {
            const navContent = mobileNav.querySelector('.mobile-nav-content');
            const desktopMenu = document.querySelector('.nav-menu');
            
            if (!desktopMenu || !navContent) return;
            
            // Clonar y adaptar el menú desktop
            const mobileMenu = desktopMenu.cloneNode(true);
            mobileMenu.className = 'mobile-nav-menu';
            
            // Adaptar enlaces para móvil
            mobileMenu.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', function(e) {
                    if (this.getAttribute('href').startsWith('#')) {
                        e.preventDefault();
                        const targetId = this.getAttribute('href');
                        const targetElement = document.querySelector(targetId);
                        
                        if (targetElement) {
                            closeMobileMenu();
                            setTimeout(() => {
                                targetElement.scrollIntoView({
                                    behavior: 'smooth',
                                    block: 'start'
                                });
                            }, 300);
                        }
                    }
                });
            });
            
            // Añadir funcionalidad a dropdowns
            mobileMenu.querySelectorAll('.has-dropdown').forEach(item => {
                const link = item.querySelector('.nav-link');
                const dropdown = item.querySelector('.dropdown-menu');
                
                if (link && dropdown) {
                    link.addEventListener('click', function(e) {
                        e.preventDefault();
                        e.stopPropagation();
                        dropdown.classList.toggle('show');
                    });
                }
            });
            
            navContent.innerHTML = `
                <div class="mobile-nav-header">
                    <h3>Menú INEC</h3>
                    <button class="mobile-close" aria-label="Cerrar menú">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            `;
            
            navContent.appendChild(mobileMenu);
            
            // Botón de cierre
            navContent.querySelector('.mobile-close').addEventListener('click', closeMobileMenu);
            
            // Añadir búsqueda móvil
            const mobileSearch = document.createElement('div');
            mobileSearch.className = 'mobile-search-container';
            mobileSearch.innerHTML = `
                <form class="mobile-search-form" role="search">
                    <input type="search" 
                           placeholder="Buscar en INEC..." 
                           aria-label="Buscar en el sitio">
                    <button type="submit" aria-label="Buscar">
                        <i class="fas fa-search"></i>
                    </button>
                </form>
            `;
            navContent.insertBefore(mobileSearch, mobileMenu);
        }
    }
    
    // 2. Control de tamaño de fuente
    const fontIncrease = document.getElementById('fontIncrease');
    const fontDecrease = document.getElementById('fontDecrease');
    
    if (fontIncrease && fontDecrease) {
        // Cargar preferencia guardada
        const savedSize = localStorage.getItem('inecFontSize');
        if (savedSize) {
            currentFontSize = parseInt(savedSize);
            html.style.fontSize = currentFontSize + 'px';
        }
        
        fontIncrease.addEventListener('click', function() {
            if (currentFontSize < 22) {
                currentFontSize++;
                updateFontSize();
            }
        });
        
        fontDecrease.addEventListener('click', function() {
            if (currentFontSize > 14) {
                currentFontSize--;
                updateFontSize();
            }
        });
        
        function updateFontSize() {
            html.style.fontSize = currentFontSize + 'px';
            localStorage.setItem('inecFontSize', currentFontSize);
            
            // Feedback visual
            const feedback = document.createElement('div');
            feedback.className = 'font-size-feedback';
            feedback.textContent = `Tamaño de texto: ${currentFontSize}px`;
            feedback.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: var(--primary-color);
                color: white;
                padding: 10px 20px;
                border-radius: 5px;
                z-index: 9999;
                animation: fadeOut 2s forwards;
            `;
            document.body.appendChild(feedback);
            
            setTimeout(() => {
                feedback.remove();
            }, 2000);
        }
    }
    
    // 3. Alto contraste
    const highContrastBtn = document.getElementById('highContrast');
    
    if (highContrastBtn) {
        // Cargar preferencia guardada
        const savedContrast = localStorage.getItem('inecHighContrast');
        if (savedContrast === 'true') {
            document.body.classList.add('high-contrast');
            highContrastBtn.classList.add('active');
        }
        
        highContrastBtn.addEventListener('click', function() {
            const isActive = document.body.classList.toggle('high-contrast');
            this.classList.toggle('active');
            localStorage.setItem('inecHighContrast', isActive);
        });
    }
    
    // 4. Generar tabla móvil
    function generateMobileTable() {
        const tableWrapper = document.querySelector('.table-wrapper');
        const dataSection = document.querySelector('.data-section');
        
        if (!tableWrapper || !dataSection) return;
        
        const table = tableWrapper.querySelector('.data-table');
        if (!table) return;
        
        // Crear contenedor para cards móviles
        const mobileCards = document.createElement('div');
        mobileCards.className = 'mobile-table-cards';
        
        // Obtener headers
        const headers = [];
        table.querySelectorAll('thead th').forEach(th => {
            headers.push(th.textContent.trim());
        });
        
        // Crear cards por fila
        table.querySelectorAll('tbody tr').forEach(row => {
            const card = document.createElement('div');
            card.className = 'data-card';
            
            const cells = row.querySelectorAll('td');
            cells.forEach((cell, index) => {
                if (headers[index]) {
                    const rowDiv = document.createElement('div');
                    rowDiv.className = 'data-card-row';
                    
                    const label = document.createElement('span');
                    label.className = 'data-card-label';
                    label.textContent = headers[index] + ':';
                    
                    const value = document.createElement('span');
                    value.className = 'data-card-value';
                    value.innerHTML = cell.innerHTML;
                    
                    rowDiv.appendChild(label);
                    rowDiv.appendChild(value);
                    card.appendChild(rowDiv);
                }
            });
            
            mobileCards.appendChild(card);
        });
        
        // Insertar después de la tabla
        dataSection.insertBefore(mobileCards, tableWrapper.nextSibling);
    }
    
    // 5. Detectar cambios de viewport
    function checkViewport() {
        const width = window.innerWidth;
        const isMobile = width <= 767;
        const isTablet = width >= 768 && width <= 1023;
        const isDesktop = width >= 1024;
        
        // Añadir clase al body para estilos específicos
        document.body.classList.remove('viewport-mobile', 'viewport-tablet', 'viewport-desktop');
        
        if (isMobile) {
            document.body.classList.add('viewport-mobile');
            // Generar tabla móvil si no existe
            if (!document.querySelector('.mobile-table-cards')) {
                generateMobileTable();
            }
        } else if (isTablet) {
            document.body.classList.add('viewport-tablet');
        } else {
            document.body.classList.add('viewport-desktop');
        }
        
        // Actualizar navegación inferior móvil
        updateMobileBottomBar();
    }
    
    // 6. Navegación inferior móvil
    function updateMobileBottomBar() {
        const isMobile = window.innerWidth <= 767;
        let bottomBar = document.querySelector('.mobile-bottom-bar');
        
        if (isMobile && !bottomBar) {
            // Crear barra inferior
            bottomBar = document.createElement('div');
            bottomBar.className = 'mobile-bottom-bar';
            bottomBar.innerHTML = `
                <button class="mobile-bottom-btn active" data-action="home">
                    <i class="fas fa-home"></i>
                    <span>Inicio</span>
                </button>
                <button class="mobile-bottom-btn" data-action="search">
                    <i class="fas fa-search"></i>
                    <span>Buscar</span>
                </button>
                <button class="mobile-bottom-btn" data-action="stats">
                    <i class="fas fa-chart-bar"></i>
                    <span>Datos</span>
                </button>
                <button class="mobile-bottom-btn" data-action="menu">
                    <i class="fas fa-bars"></i>
                    <span>Menú</span>
                </button>
            `;
            document.body.appendChild(bottomBar);
            
            // Añadir event listeners
            bottomBar.querySelectorAll('.mobile-bottom-btn').forEach(btn => {
                btn.addEventListener('click', function() {
                    const action = this.dataset.action;
                    
                    // Remover active de todos
                    bottomBar.querySelectorAll('.mobile-bottom-btn').forEach(b => {
                        b.classList.remove('active');
                    });
                    
                    // Añadir active al clickeado
                    this.classList.add('active');
                    
                    // Ejecutar acción
                    switch(action) {
                        case 'home':
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                            break;
                        case 'search':
                            document.querySelector('.search-form input')?.focus();
                            break;
                        case 'stats':
                            document.querySelector('.indicators-section')?.scrollIntoView({
                                behavior: 'smooth'
                            });
                            break;
                        case 'menu':
                            mobileMenuToggle?.click();
                            break;
                    }
                });
            });
        } else if (!isMobile && bottomBar) {
            bottomBar.remove();
        }
    }
    
    // 7. Lazy loading para imágenes
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                        img.removeAttribute('data-src');
                    }
                    imageObserver.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
    
    // 8. Formularios responsivos
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            if (window.innerWidth <= 767) {
                // Validación adicional para móvil
                const requiredFields = this.querySelectorAll('[required]');
                let isValid = true;
                
                requiredFields.forEach(field => {
                    if (!field.value.trim()) {
                        field.style.borderColor = 'var(--accent-red)';
                        isValid = false;
                    }
                });
                
                if (!isValid) {
                    e.preventDefault();
                    alert('Por favor, complete todos los campos requeridos.');
                }
            }
        });
    });
    
    // 9. Inicialización
    checkViewport();
    window.addEventListener('resize', checkViewport);
    window.addEventListener('orientationchange', checkViewport);
    
    // 10. Feedback táctil mejorado
    document.addEventListener('touchstart', function() {}, { passive: true });
    
    // 11. Prevenir zoom en inputs en iOS
    document.addEventListener('touchstart', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
            document.body.style.zoom = "100%";
        }
    });
});