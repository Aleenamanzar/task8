const categoriesData = [
    {
        title: "Web Development",
        desc: "Build modern websites and web apps using HTML, CSS, and JavaScript.",
        icon: "fa-code",
        type: "tech"
    },
    {
        title: "Graphic Design",
        desc: "Create stunning visuals, logos, and graphics for brands and campaigns.",
        icon: "fa-paint-brush",
        type: "design"
    },
    {
        title: "Data Science",
        desc: "Analyze data, build models, and uncover insights for decision making.",
        icon: "fa-database",
        type: "tech"
    },
    {
        title: "UI/UX Design",
        desc: "Design intuitive interfaces and craft seamless user experiences.",
        icon: "fa-object-group",
        type: "design"
    },
    {
        title: "WordPress Development",
        desc: "Develop and customize WordPress sites for various needs.",
        icon: "fa-wordpress",
        type: "tech"
    },
    {
        title: "Digital Marketing",
        desc: "Promote brands online through SEO, social media, and campaigns.",
        icon: "fa-bullhorn",
        type: "design"
    },
    {
        title: "Mobile App Development",
        desc: "Create mobile apps for Android and iOS platforms.",
        icon: "fa-mobile-alt",
        type: "tech"
    },
    {
        title: "Video Editing",
        desc: "Edit and produce engaging video content for various platforms.",
        icon: "fa-film",
        type: "design"
    }
];

const categoriesContainer = document.getElementById('categories');
const filterTechBtn = document.getElementById('filter-tech');
const filterDesignBtn = document.getElementById('filter-design');
const filterAllBtn = document.getElementById('filter-all');
const toggleViewBtn = document.getElementById('toggle-view');
const scrollTopBtn = document.getElementById('scrollTopBtn');

let currentFilter = 'all';
let gridView = true;

function renderCategories() {
    categoriesContainer.innerHTML = '';
    let filtered = categoriesData.filter(cat => {
        if (currentFilter === 'all') return true;
        return cat.type === currentFilter;
    });
    filtered.forEach(cat => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="icon"><i class="fas ${cat.icon}"></i></div>
            <div class="card-title">${cat.title}</div>
            <div class="card-desc">${cat.desc}</div>
            <button class="apply-btn">Apply Now</button>
        `;
        categoriesContainer.appendChild(card);
    });
    animateCards();
}

function setFilter(type) {
    currentFilter = type;
    filterTechBtn.classList.remove('active');
    filterDesignBtn.classList.remove('active');
    filterAllBtn.classList.remove('active');
    if (type === 'tech') filterTechBtn.classList.add('active');
    else if (type === 'design') filterDesignBtn.classList.add('active');
    else filterAllBtn.classList.add('active');
    renderCategories();
}

filterTechBtn.addEventListener('click', () => setFilter('tech'));
filterDesignBtn.addEventListener('click', () => setFilter('design'));
filterAllBtn.addEventListener('click', () => setFilter('all'));

toggleViewBtn.addEventListener('click', () => {
    gridView = !gridView;
    categoriesContainer.classList.toggle('grid-view', gridView);
    categoriesContainer.classList.toggle('list-view', !gridView);
    toggleViewBtn.innerHTML = gridView ? '<i class="fas fa-th-large"></i> Grid/List' : '<i class="fas fa-list"></i> Grid/List';
});

// Scroll-to-top button
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Animate cards on scroll
function animateCards() {
    const cards = document.querySelectorAll('.card');
    cards.forEach(card => {
        card.classList.remove('visible');
    });
    setTimeout(() => {
        cards.forEach((card, i) => {
            setTimeout(() => {
                card.classList.add('visible');
            }, 100 * i);
        });
    }, 100);
}

// Initial render
renderCategories();

// Animate cards when scrolling into view
window.addEventListener('scroll', () => {
    document.querySelectorAll('.card').forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            card.classList.add('visible');
        }
    });
});
