document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const menuItems = document.querySelectorAll("[data-menu-item]");
    const allLinks = document.querySelectorAll('.nav-link, .sub-menu-link');

    menuItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        if (link) {
            link.addEventListener('click', (e) => {
                if (!sidebar.classList.contains('expanded') && item.classList.contains('nav-item')) {
                    sidebar.classList.add('expanded');
                }
                
                if (item.classList.contains('nav-item')) {
                    e.preventDefault();
                    item.classList.toggle('open');
                }
            });
        }
    });

    allLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            allLinks.forEach(l => l.classList.remove('active'));
            
            if (link.classList.contains('sub-menu-link')) {
                link.classList.add('active');
                link.closest('.nav-item').classList.add('active');
            } else if (link.parentElement.classList.contains('nav-item')) {
                link.parentElement.classList.add('active');
            } else {
                link.classList.add('active');
            }
        });
    });
});