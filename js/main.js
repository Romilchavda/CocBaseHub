// js/main.js
document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. HOME PAGE & TOWNHALL LOGIC ---
    const thGrid = document.getElementById('th-grid');
    if (thGrid) {
        // Show TH9 to TH16
        for (let i = 16; i >= 9; i--) {
            const card = document.createElement('a');
            card.href = `townhall.html?th=${i}`;
            card.className = "bg-gray-800 border border-gray-700 hover:border-yellow-500 rounded-lg p-6 text-center transform hover:-translate-y-2 transition duration-300 shadow-lg cursor-pointer block";
            card.innerHTML = `
                <h3 class="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-200">TH ${i}</h3>
                <p class="text-gray-400 mt-2 text-sm">View Bases <i class="fa-solid fa-arrow-right"></i></p>
            `;
            thGrid.appendChild(card);
        }
    }

    // Townhall Filtering Logic (If on townhall.html)
    const basesGrid = document.getElementById('bases-grid');
    if (basesGrid && typeof basesData !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        const currentTH = parseInt(urlParams.get('th')) || 16; 
        document.getElementById('th-title').innerText = `Townhall ${currentTH} Bases`;
        let filteredBases = basesData.filter(base => base.th === currentTH);

        const renderBases = (bases) => {
            basesGrid.innerHTML = '';
            if (bases.length === 0) {
                basesGrid.innerHTML = `<p class="text-gray-400 col-span-full text-center text-xl">No bases found for this category yet!</p>`;
                return;
            }
            bases.forEach(base => {
                const tagsHTML = base.tags.map(tag => `<span class="bg-gray-700 text-xs px-2 py-1 rounded text-yellow-400 border border-yellow-600/30">#${tag}</span>`).join('');
                const card = document.createElement('div');
                card.className = "bg-gray-800 rounded-xl overflow-hidden shadow-2xl border border-gray-700 hover:border-yellow-500 transition duration-300";
                card.innerHTML = `
                    <img src="${base.image}" alt="Base Image" class="w-full h-48 object-cover">
                    <div class="p-5">
                        <h3 class="text-xl font-bold text-white mb-2">${base.name}</h3>
                        <div class="flex flex-wrap gap-2 mb-4">${tagsHTML}</div>
                        <a href="${base.link}" target="_blank" class="block text-center bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition w-full">
                            <i class="fa-solid fa-link"></i> Copy Base
                        </a>
                    </div>
                `;
                basesGrid.appendChild(card);
            });
        }
        renderBases(filteredBases);
        
        // Tags filter logic
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => {
                    b.classList.remove('bg-yellow-500', 'text-gray-900');
                    b.classList.add('bg-gray-700', 'text-white');
                });
                e.target.classList.remove('bg-gray-700', 'text-white');
                e.target.classList.add('bg-yellow-500', 'text-gray-900');

                const filterValue = e.target.getAttribute('data-filter');
                if (filterValue === 'all') {
                    renderBases(filteredBases);
                } else {
                    const specificBases = filteredBases.filter(base => base.tags.includes(filterValue));
                    renderBases(specificBases);
                }
            });
        });
    }

    // User Upload UI Change on Home Page
    const userImgInput = document.getElementById('user-base-img');
    if (userImgInput) {
        userImgInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                document.getElementById('user-file-text').innerText = this.files[0].name;
                document.getElementById('user-file-text').classList.add('text-yellow-400');
            }
        });
    }

    // --- 2. ADMIN PANEL LOGIC ---
    
    // Login System (Mock logic for UI purposes)
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const id = document.getElementById('admin-id').value;
            const pass = document.getElementById('admin-pass').value;
            
            // DEMO ID & Password (Ise real me backend se verify karte hain)
            if (id === 'admin' && pass === 'coc123') {
                document.getElementById('login-section').classList.add('hidden');
                document.getElementById('dashboard-section').classList.remove('hidden');
            } else {
                document.getElementById('login-error').classList.remove('hidden');
            }
        });
    }

    // Logout
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            document.getElementById('login-section').classList.remove('hidden');
            document.getElementById('dashboard-section').classList.add('hidden');
            document.getElementById('admin-id').value = '';
            document.getElementById('admin-pass').value = '';
            document.getElementById('login-error').classList.add('hidden');
        });
    }

    // Admin Image Upload Preview
    const adminImgInput = document.getElementById('admin-base-img');
    if (adminImgInput) {
        adminImgInput.addEventListener('change', function() {
            if (this.files && this.files[0]) {
                document.getElementById('admin-file-text').innerText = this.files[0].name;
                
                // Show Image Preview
                const reader = new FileReader();
                reader.onload = function(e) {
                    const preview = document.getElementById('image-preview');
                    preview.src = e.target.result;
                    preview.classList.remove('hidden');
                }
                reader.readAsDataURL(this.files[0]);
            }
        });
    }

    // Admin Form Submit Alert
    const adminForm = document.getElementById('add-base-form');
    if (adminForm) {
        adminForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Image and Base Link Prepared! (Connect to Backend to save)");
            adminForm.reset();
            document.getElementById('image-preview').classList.add('hidden');
            document.getElementById('admin-file-text').innerText = "Click to upload image";
        });
    }
});