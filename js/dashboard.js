document.addEventListener('DOMContentLoaded', () => {
    const logoutBtn = document.getElementById('logout-btn');
    const dropdownLogoutBtn = document.getElementById('dropdown-logout');
    
    const performLogout = (e) => {
        if(e) e.preventDefault();
        window.location.href = 'index.html';
    };

    if (logoutBtn) logoutBtn.addEventListener('click', performLogout);
    if (dropdownLogoutBtn) dropdownLogoutBtn.addEventListener('click', performLogout);

    // Initialize local storage arrays if they don't exist
    if (!localStorage.getItem('nexus_books')) localStorage.setItem('nexus_books', JSON.stringify([]));
    if (!localStorage.getItem('nexus_categories')) localStorage.setItem('nexus_categories', JSON.stringify([]));
    if (!localStorage.getItem('nexus_reads')) localStorage.setItem('nexus_reads', JSON.stringify([]));
    if (!localStorage.getItem('nexus_users')) localStorage.setItem('nexus_users', JSON.stringify([]));
    
    // Load Profile Image if saved
    const savedAvatar = localStorage.getItem('nexus_current_user_avatar');
    const topbarProfileImg = document.getElementById('topbarProfileImg');
    const profileImagePreview = document.getElementById('profileImagePreview');
    if (savedAvatar) {
        if (topbarProfileImg) topbarProfileImg.src = savedAvatar;
        if (profileImagePreview) profileImagePreview.src = savedAvatar;
    }

    // Render functions
    const renderBooks = () => {
        const books = JSON.parse(localStorage.getItem('nexus_books'));
        const tbody = document.getElementById('bookTable');
        const dashTbody = document.getElementById('dashboardBooksTableBody');
        
        let htmlContent = '';
        if(books.length === 0) {
            htmlContent = `<tr><td colspan="4" class="text-center">No books found</td></tr>`;
        } else {
            books.forEach((book, index) => {
                htmlContent += `
                    <tr>
                        <td>${book.title}</td>
                        <td>${book.author}</td>
                        <td>${book.category}</td>
                        <td><span class="badge-status">Available</span></td>
                    </tr>
                `;
            });
        }
        
        if (tbody) tbody.innerHTML = htmlContent;
        if (dashTbody) dashTbody.innerHTML = htmlContent;
    };

    const renderCategories = () => {
        const categories = JSON.parse(localStorage.getItem('nexus_categories'));
        const tbody = document.getElementById('categoryTable');
        const dashTbody = document.getElementById('dashboardCategoriesTableBody');
        
        let htmlContent = '';
        if(categories.length === 0) {
            htmlContent = `<tr><td colspan="2" class="text-center">No categories found</td></tr>`;
        } else {
            categories.forEach((cat, index) => {
                htmlContent += `
                    <tr>
                        <td>${index + 1}</td>
                        <td>${cat.name}</td>
                    </tr>
                `;
            });
        }

        if (tbody) tbody.innerHTML = htmlContent;
        if (dashTbody) dashTbody.innerHTML = htmlContent;
    };

    const renderReads = () => {
        const reads = JSON.parse(localStorage.getItem('nexus_reads'));
        const tbody = document.getElementById('readTable');
        const dashTbody = document.getElementById('dashboardReadsTableBody');
        
        let htmlContent = '';
        if(reads.length === 0) {
            htmlContent = `<tr><td colspan="3" class="text-center">No reads found</td></tr>`;
        } else {
            reads.forEach((read, index) => {
                htmlContent += `
                    <tr>
                        <td>${read.userId}</td>
                        <td>${read.bookName}</td>
                        <td>${read.date}</td>
                    </tr>
                `;
            });
        }

        if (tbody) tbody.innerHTML = htmlContent;
        if (dashTbody) dashTbody.innerHTML = htmlContent;
    };

    const renderUsers = () => {
        const users = JSON.parse(localStorage.getItem('nexus_users'));
        const tbody = document.getElementById('userTable');
        const recentTbody = document.getElementById('recentUsersTableBody');
        
        const htmlContent = users.map(user => `
            <tr>
                <td>${user.fullname}</td>
                <td>${user.userid}@gmail.com</td>
                <td><span class="badge-role">${user.userid === 'admin' ? 'Admin' : 'User'}</span></td>
                <td><span class="badge-status">Active</span></td>
            </tr>
        `).join('');

        if (tbody) tbody.innerHTML = htmlContent;
        if (recentTbody) recentTbody.innerHTML = htmlContent;
    };

    // Form Submissions
    const addBookForm = document.getElementById('addBookForm');
    if (addBookForm) {
        addBookForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const books = JSON.parse(localStorage.getItem('nexus_books'));
            books.push({
                title: document.getElementById('bookTitle').value,
                author: document.getElementById('bookAuthor').value,
                category: document.getElementById('bookCategory').value
            });
            localStorage.setItem('nexus_books', JSON.stringify(books));
            renderBooks();
            addBookForm.reset();
            bootstrap.Modal.getInstance(document.getElementById('addBookModal')).hide();
            if (typeof showToast === 'function') showToast('Book added successfully!', 'success');
        });
    }

    const addCategoryForm = document.getElementById('addCategoryForm');
    if (addCategoryForm) {
        addCategoryForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const categories = JSON.parse(localStorage.getItem('nexus_categories'));
            categories.push({
                name: document.getElementById('categoryName').value
            });
            localStorage.setItem('nexus_categories', JSON.stringify(categories));
            renderCategories();
            addCategoryForm.reset();
            bootstrap.Modal.getInstance(document.getElementById('addCategoryModal')).hide();
            if (typeof showToast === 'function') showToast('Category added successfully!', 'success');
        });
    }

    const addReadForm = document.getElementById('addReadForm');
    if (addReadForm) {
        addReadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const reads = JSON.parse(localStorage.getItem('nexus_reads'));
            reads.push({
                userId: document.getElementById('readUserId').value,
                bookName: document.getElementById('readBookName').value,
                date: document.getElementById('readDate').value
            });
            localStorage.setItem('nexus_reads', JSON.stringify(reads));
            renderReads();
            addReadForm.reset();
            bootstrap.Modal.getInstance(document.getElementById('addReadModal')).hide();
            if (typeof showToast === 'function') showToast('Read record added successfully!', 'success');
        });
    }

    const addUserForm = document.getElementById('addUserForm');
    if (addUserForm) {
        addUserForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const users = JSON.parse(localStorage.getItem('nexus_users'));
            const userid = document.getElementById('addUserId').value;
            
            if (users.some(u => u.userid === userid)) {
                if (typeof showToast === 'function') showToast('User ID already exists.', 'error');
                return;
            }

            users.push({
                fullname: document.getElementById('addFullname').value,
                userid: userid,
                password: document.getElementById('addUserPassword').value
            });
            localStorage.setItem('nexus_users', JSON.stringify(users));
            renderUsers();
            addUserForm.reset();
            bootstrap.Modal.getInstance(document.getElementById('addUserModal')).hide();
            if (typeof showToast === 'function') showToast('User added successfully!', 'success');
        });
    }

    // Global Search Functionality
    const globalSearch = document.getElementById('globalSearch');
    if (globalSearch) {
        globalSearch.addEventListener('keyup', (e) => {
            const query = e.target.value.toLowerCase();
            const allTbodys = document.querySelectorAll('.main table tbody');
            
            allTbodys.forEach(tbody => {
                const section = tbody.closest('div[id$="Section"]');
                if (section && section.style.display !== 'none') {
                    const rows = tbody.querySelectorAll('tr');
                    rows.forEach(row => {
                        const firstCell = row.querySelector('td');
                        if (firstCell && firstCell.getAttribute('colspan')) return; // Skip "No data" rows
                        
                        const rowText = row.innerText.toLowerCase();
                        if (rowText.includes(query)) {
                            row.style.display = '';
                        } else {
                            row.style.display = 'none';
                        }
                    });
                }
            });
        });
    }

    // Update Profile Image
    const updateProfileForm = document.getElementById('updateProfileForm');
    const profileImageInput = document.getElementById('profileImageInput');
    
    if (profileImageInput) {
        profileImageInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = function(event) {
                    if (profileImagePreview) {
                        profileImagePreview.src = event.target.result;
                    }
                };
                reader.readAsDataURL(file);
            }
        });
    }

    if (updateProfileForm) {
        updateProfileForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (profileImagePreview && topbarProfileImg) {
                const newAvatar = profileImagePreview.src;
                localStorage.setItem('nexus_current_user_avatar', newAvatar);
                topbarProfileImg.src = newAvatar;
                bootstrap.Modal.getInstance(document.getElementById('updateProfileModal')).hide();
                if (typeof showToast === 'function') showToast('Profile updated successfully!', 'success');
            }
        });
    }

    // Initial render
    renderBooks();
    renderCategories();
    renderReads();
    renderUsers();
});
function showSection(sectionId, element) {
    const sections = [
        "dashboardSection",
        "booksSection",
        "categoriesSection",
        "readsSection",
        "usersSection",
        "settingsSection"
    ];

    sections.forEach(function(id) {
        const section = document.getElementById(id);
        if (section) {
            section.style.display = "none";
        }
    });

    const current = document.getElementById(sectionId);
    if (current) {
        current.style.display = "block";
    }

    // Remove active class from all sidebar items
    document.querySelectorAll(".sidebar ul li").forEach(function(item) {
        item.classList.remove("active");
    });

    // Add active class to clicked element and update topbar title
    if (element) {
        element.classList.add("active");
        
        const sectionName = element.innerText.trim();
        const topbarTitle = document.getElementById('topbar-title');
        if(topbarTitle) {
            topbarTitle.innerText = sectionName;
        }
    }
}