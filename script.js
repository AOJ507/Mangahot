// Initial Setup
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    lucide.createIcons();
    
    // Check Age Gate
    checkAgeVerification();
    
    // Render Content
    renderCategories();
    renderMangaGrid();
});

// Age Verification Logic
function checkAgeVerification() {
    const isVerified = localStorage.getItem('ageVerified');
    const ageGate = document.getElementById('age-gate');
    
    if (isVerified === 'true') {
        ageGate.style.display = 'none';
        document.body.style.overflow = 'auto'; // Re-enable scroll
    } else {
        ageGate.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Disable scroll
    }
}

function verifyAge(isAdult) {
    if (isAdult) {
        localStorage.setItem('ageVerified', 'true');
        const ageGate = document.getElementById('age-gate');
        ageGate.classList.add('opacity-0');
        setTimeout(() => {
            ageGate.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 500);
    } else {
        window.location.href = 'https://www.google.com'; // Redirect away
    }
}

// Mock Data
const categories = [
    { name: 'Romance', color: 'from-pink-500 to-rose-500' },
    { name: 'NTR', color: 'from-purple-500 to-indigo-500' },
    { name: 'Drama', color: 'from-blue-500 to-cyan-500' },
    { name: 'Campus', color: 'from-green-500 to-emerald-500' },
    { name: 'Office', color: 'from-orange-500 to-amber-500' },
    { name: 'Fantasy', color: 'from-red-500 to-orange-500' }
];

// Using Unsplash placeholder images that look somewhat relevant (atmospheric/moody/anime-style)
const comics = [
    {
        id: 1,
        title: "Midnight Secretary",
        tags: ["Office", "Romance"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1620662736427-b8a198f52c4d?q=80&w=600&auto=format&fit=crop",
        views: "1.2M"
    },
    {
        id: 2,
        title: "Forbidden Lesson",
        tags: ["Campus", "Drama"],
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1542255712-426d03bd3969?q=80&w=600&auto=format&fit=crop",
        views: "850K"
    },
    {
        id: 3,
        title: "The Neighbor's Secret",
        tags: ["NTR", "Drama"],
        rating: 4.2,
        image: "https://images.unsplash.com/photo-1517732306149-e8f129dcb95c?q=80&w=600&auto=format&fit=crop",
        views: "2.1M"
    },
    {
        id: 4,
        title: "Crimson Desire",
        tags: ["Fantasy", "Vampire"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1534068590799-09895a701e3e?q=80&w=600&auto=format&fit=crop",
        views: "3M"
    },
     {
        id: 5,
        title: "My Landlady",
        tags: ["Romance", "Slice of Life"],
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=600&auto=format&fit=crop",
        views: "900K"
    },
    {
        id: 6,
        title: "Sister's Friends",
        tags: ["Campus", "Harem"],
        rating: 4.3,
        image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=600&auto=format&fit=crop",
        views: "1.5M"
    },
    {
        id: 7,
        title: "Boss's Wife",
        tags: ["NTR", "Office"],
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=600&auto=format&fit=crop",
        views: "500K"
    },
    {
        id: 8,
        title: "Private Tutor",
        tags: ["Campus", "Romance"],
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1610483178559-67d71d87e0b5?q=80&w=600&auto=format&fit=crop",
        views: "1.1M"
    },
    {
        id: 9,
        title: "Velvet Touch",
        tags: ["GL", "Romance"],
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1618397755259-741f237ef86a?q=80&w=600&auto=format&fit=crop",
        views: "750K"
    },
    {
        id: 10,
        title: "Alpha's Claim",
        tags: ["BL", "Fantasy"],
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1536412597336-ade7b5dc6ec7?q=80&w=600&auto=format&fit=crop",
        views: "2.3M"
    }

];

// Render Functions
function renderCategories() {
    const grid = document.getElementById('category-grid');
    categories.forEach(cat => {
        const div = document.createElement('div');
        div.className = `group cursor-pointer relative overflow-hidden rounded-xl aspect-[2/1] transition-transform hover:scale-[1.02]`;
        div.innerHTML = `
            <div class="absolute inset-0 bg-gradient-to-br ${cat.color} opacity-80 group-hover:opacity-100 transition-opacity"></div>
            <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-white font-bold text-lg tracking-wide shadow-black drop-shadow-md">${cat.name}</span>
            </div>
            <div class="absolute inset-0 border-2 border-white/0 group-hover:border-white/20 rounded-xl transition-all"></div>
        `;
        grid.appendChild(div);
    });
}

function renderMangaGrid() {
    const grid = document.getElementById('manga-grid');
    
    comics.forEach(comic => {
        const card = document.createElement('div');
        card.className = 'manga-card group cursor-pointer';
        card.onclick = () => openReader(comic);
        
        card.innerHTML = `
            <div class="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 bg-gray-800 border border-white/5">
                <img src="${comic.image}" alt="${comic.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/90 to-transparent p-4 flex flex-col justify-end">
                    <span class="text-primary text-xs font-bold mb-1">${comic.tags[0]}</span>
                    <div class="flex items-center gap-1 text-yellow-500 text-xs">
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i> ${comic.rating}
                    </div>
                </div>
                <div class="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">
                    18+
                </div>
            </div>
            <h3 class="text-white font-bold text-base leading-tight group-hover:text-primary transition-colors">${comic.title}</h3>
            <div class="flex items-center justify-between text-gray-500 text-sm mt-1">
                <span>Chap 45</span>
                <span class="flex items-center gap-1 text-xs"><i data-lucide="eye" class="w-3 h-3"></i> ${comic.views}</span>
            </div>
        `;
        
        grid.appendChild(card);
    });
    
    lucide.createIcons();
}

// Reader Logic
function openReader(comic) {
    const modal = document.getElementById('reader-modal');
    const title = document.getElementById('reader-title');
    const content = document.getElementById('reader-content');
    
    title.innerText = comic.title;
    content.innerHTML = ''; // Clear previous content
    
    // Simulate loading chapters
    for(let i = 0; i < 5; i++) {
        // Using vertical aspect ratio placeholders
        const img = document.createElement('img');
        const uniqueWidth = 800; // Fixed width
        const uniqueHeight = 1200 + i; // Slightly different height to avoid caching issues sometimes, though irrelevant with unsplash params
        
        // Random "Manga Page" like placeholder
        img.src = `https://images.unsplash.com/photo-1544376798-89aa6b82c975?q=80&w=800&auto=format&fit=crop`; 
        // In a real app this would be different pages
        
        img.className = 'reader-image mb-0 shadow-2xl';
        content.appendChild(img);
    }

    modal.classList.remove('hidden');
    // Small delay to allow display:flex to apply before opacity transition
    setTimeout(() => {
        modal.classList.remove('opacity-0');
    }, 10);
    
    document.body.style.overflow = 'hidden';
}

function closeReader() {
    const modal = document.getElementById('reader-modal');
    modal.classList.add('opacity-0');
    
    setTimeout(() => {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }, 300);
}
