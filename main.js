const countries = [
    { name: "United Kingdom (UK)", icon: "landmark", image: "https://images.unsplash.com/photo-1486299267070-83823f5448dd?auto=format&fit=crop&q=80&w=800" },
    { name: "Australia (AUS)", icon: "map", image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=800" },
    { name: "Canada (CA)", icon: "compass", image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?auto=format&fit=crop&q=80&w=800" },
    { name: "USA", icon: "flag", image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=800" },
    { name: "Germany (GER)", icon: "landmark", image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=800" },
    { name: "Cyprus Island", icon: "map-pin", image: "images/cyprus.jpg" },
    { name: "France", icon: "map-pin", image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800" },
    { name: "Italy", icon: "map-pin", image: "https://images.unsplash.com/photo-1529243856184-fd5465488984?auto=format&fit=crop&q=80&w=800" },
    { name: "Turkey", icon: "map-pin", image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&q=80&w=800" },
    { name: "Malta", icon: "map-pin", image: "images/malta.jpg" },
    { name: "Kyrgyzstan", icon: "map-pin", image: "images/kyrgyzstan.jpg" },
    { name: "Sweden", icon: "map-pin", image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?auto=format&fit=crop&q=80&w=800" },
    { name: "Finland", icon: "map-pin", image: "images/finland.jpg" }
];

const techCourses = [
    { name: "Graphic Designing", icon: "palette", desc: "Master Adobe Suite and Visual Branding.", image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800" },
    { name: "Microsoft Office", icon: "file-text", desc: "Expertise in Word, Excel, and Powerpoint.", image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800" },
    { name: "Content Writing", icon: "pen-tool", desc: "Creative and SEO-optimized professional writing.", image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800" },
    { name: "AI & Automation", icon: "cpu", desc: "Learn to leverage LLMs and AI for productivity.", image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" },
    { name: "Corel Draw", icon: "layers", desc: "Vector graphics and print design essentials.", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800" },
    { name: "Digital Marketing", icon: "trending-up", desc: "Strategy for social media and search engines.", image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800" },
    { name: "Web Development", icon: "code", desc: "Full-stack foundations for the modern web.", image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800" },
    { name: "Freelancing", icon: "briefcase", desc: "Learn to earn from global platforms like Upwork & Fiverr.", image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800" },
    { name: "SEO Expert", icon: "search", desc: "Search Engine Optimization for organic growth.", image: "images/seo-ai.png" },
    { name: "Video Editing", icon: "video", desc: "Professional video montage and storytelling.", image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800" },
    { name: "Social Media Marketing", icon: "share-2", desc: "Master Facebook, Instagram, and LinkedIn ads.", image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800" }
];

document.addEventListener("DOMContentLoaded", () => {
    // Populate Countries
    const countriesList = document.getElementById("countries-list");
    countries.forEach(country => {
        const card = document.createElement("div");
        card.className = "country-card";
        card.innerHTML = `
            <img class="card-img" src="${country.image}" alt="${country.name}">
            <div class="card-content">
                <div class="icon-box"><i data-lucide="${country.icon}"></i></div>
                <span>${country.name}</span>
            </div>
        `;
        countriesList.appendChild(card);
    });

    // Populate Tech Courses
    const techList = document.getElementById("tech-list");
    techCourses.forEach(course => {
        const card = document.createElement("div");
        card.className = "tech-card";
        card.innerHTML = `
            <img class="card-img" src="${course.image}" alt="${course.name}">
            <div class="card-content">
                <div class="icon-box"><i data-lucide="${course.icon}"></i></div>
                <h3>${course.name}</h3>
                <p>${course.desc}</p>
            </div>
        `;
        techList.appendChild(card);
    });

    // Mobile Menu & Sidebar Interactivity
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const closeSidebarBtn = document.getElementById('close-sidebar');

    function openSidebar() {
        mobileSidebar.classList.add('active');
        sidebarOverlay.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }

    function closeSidebar() {
        mobileSidebar.classList.remove('active');
        sidebarOverlay.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling
    }

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', openSidebar);
    }

    if (closeSidebarBtn) {
        closeSidebarBtn.addEventListener('click', closeSidebar);
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeSidebar);
    }

    // Sidebar Dropdown Interactivity
    const sidebarDropdowns = document.querySelectorAll('.sidebar-dropdown');
    sidebarDropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.sidebar-dropdown-trigger');
        trigger.addEventListener('click', () => {
            dropdown.classList.toggle('active');
        });
    });

    // Close sidebar when clicking a link
    document.querySelectorAll('.mobile-sidebar a:not(.sidebar-dropdown-trigger)').forEach(link => {
        link.addEventListener('click', closeSidebar);
    });

    const dropdownContainers = document.querySelectorAll('.dropdown');
    dropdownContainers.forEach(drop => {
        const trigger = drop.querySelector('.dropdown-trigger');
        if (trigger) {
            trigger.addEventListener('click', (e) => {
                if (window.innerWidth <= 1024) {
                    e.preventDefault();
                    drop.classList.toggle('active');
                }
            });
        }
    });

    // Intersection Observer for Reveal animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "opacity 0.8s ease-out, transform 0.8s ease-out";
        observer.observe(el);
    });

    // Reusable Slider Functionality
    function initializeSlider(container) {
        const sliderWrapper = container.querySelector('.slides');
        const slides = container.querySelectorAll('.slide');
        const dots = container.querySelectorAll('.dot');
        let currentSlide = 0;
        const slideInterval = 3000;

        function showSlide(n) {
            let itemsPerView = 3;
            if (window.innerWidth <= 1024) itemsPerView = 2;
            if (window.innerWidth <= 576) itemsPerView = 1;

            const maxSlide = Math.max(0, slides.length - itemsPerView);
            if (n > maxSlide) currentSlide = 0;
            else if (n < 0) currentSlide = maxSlide;
            else currentSlide = n;

            if (sliderWrapper) {
                const offsetWidth = currentSlide * (100 / itemsPerView);
                sliderWrapper.style.transform = `translateX(-${offsetWidth}%)`;
            }

            dots.forEach((dot, index) => {
                dot.classList.toggle('active', index === currentSlide);
            });
        }

        function nextSlide() { showSlide(currentSlide + 1); }

        let timer = setInterval(nextSlide, slideInterval);

        container.addEventListener('mouseenter', () => clearInterval(timer));
        container.addEventListener('mouseleave', () => {
            timer = setInterval(nextSlide, slideInterval);
        });

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => {
                showSlide(index);
                clearInterval(timer);
                timer = setInterval(nextSlide, slideInterval);
            });
        });

        window.addEventListener('resize', () => showSlide(currentSlide));
        showSlide(0);
    }

    // Initialize all sliders
    document.querySelectorAll('.slider-container').forEach(container => {
        initializeSlider(container);
    });


    // Theme Toggle Functionality
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = themeToggle ? themeToggle.querySelector('i') : null;

    // Themes: 'light', 'dark', 'system'
    let currentTheme = localStorage.getItem('theme') || 'system';

    function applyTheme(theme) {
        if (theme === 'system') {
            const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
            if (themeIcon) themeIcon.setAttribute('data-lucide', 'monitor');
        } else {
            document.documentElement.setAttribute('data-theme', theme);
            if (themeIcon) themeIcon.setAttribute('data-lucide', theme === 'dark' ? 'moon' : 'sun');
        }

        // Refresh Lucide Icons
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (currentTheme === 'light') currentTheme = 'dark';
            else if (currentTheme === 'dark') currentTheme = 'system';
            else currentTheme = 'light';

            localStorage.setItem('theme', currentTheme);
            applyTheme(currentTheme);
        });
    }

    // Initialize theme
    applyTheme(currentTheme);

    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
        if (currentTheme === 'system') {
            applyTheme('system');
        }
    });

    // Dot navigation
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
            clearInterval(timer);
            timer = setInterval(nextSlide, slideInterval);
        });
    });

    // Refresh Lucide Icons
    if (window.lucide) {
        window.lucide.createIcons();
    }
});
