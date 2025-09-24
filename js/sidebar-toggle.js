document.addEventListener("DOMContentLoaded", () => {
    const sidebar = document.getElementById("sidebar");
    const desktopToggle = document.getElementById("sidebar-toggle");
    const mobileToggle = document.getElementById("sidebar-toggle-mobile");
    const layoutContainer = document.querySelector(".layout-container");

    const toggleSidebar = () => {
        const isMobile = window.innerWidth <= 768;
        sidebar.classList.toggle("expanded");
        if (isMobile) {
            layoutContainer.classList.toggle("sidebar-open");
        }
    };

    desktopToggle.addEventListener("click", toggleSidebar);
    mobileToggle.addEventListener("click", toggleSidebar);

    layoutContainer.addEventListener("click", (e) => {
        if (window.innerWidth <= 768 && e.target === layoutContainer) {
            sidebar.classList.remove("expanded");
            layoutContainer.classList.remove("sidebar-open");
        }
    });
});