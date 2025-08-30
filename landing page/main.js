document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation links
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Optional: Add a simple scroll-to-top button if needed later
    // window.addEventListener('scroll', () => {
    //     const scrollTopButton = document.getElementById('scrollTopBtn');
    //     if (window.scrollY > 300) {
    //         scrollTopButton.style.display = 'block';
    //     } else {
    //         scrollTopButton.style.display = 'none';
    //     }
    // });

    // document.getElementById('scrollTopBtn').addEventListener('click', () => {
    //     window.scrollTo({
    //         top: 0,
    //         behavior: 'smooth'
    //     });
    // });
});