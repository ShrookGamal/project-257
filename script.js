document.addEventListener('DOMContentLoaded', () => {
    
    // 1. تهيئة مكتبة الأنميشن AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });

    // 2. تعريف العناصر
    const openMenu = document.getElementById('openMenu');
    const closeMenu = document.getElementById('closeMenu');
    const sideMenu = document.getElementById('sideMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    const header = document.getElementById('main-header');
    const navLinks = document.querySelectorAll('.nav-desktop ul li a');
    const mobileLinks = document.querySelectorAll('.mobile-links a');
    const sections = document.querySelectorAll('section');

    // 3. التحكم في القائمة الجانبية (الموبايل)
    const openMobileMenu = () => {
        sideMenu.classList.add('active');
        menuOverlay.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        const links = document.querySelectorAll('.mobile-links li');
        links.forEach((link, index) => {
            link.style.transitionDelay = `${(index + 1) * 0.1}s`;
        });
    };

    const closeMobileMenu = () => {
        sideMenu.classList.remove('active');
        menuOverlay.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    if(openMenu) openMenu.addEventListener('click', openMobileMenu);
    if(closeMenu) closeMenu.addEventListener('click', closeMobileMenu);
    if(menuOverlay) menuOverlay.addEventListener('click', closeMobileMenu);
    mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

    // 4. مراقبة السكرول (Header + Active Section)
    window.addEventListener('scroll', () => {
        // تغيير شكل الهيدر
        if (window.scrollY > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // تحديد السكشن النشط (Active Link)
        let current = "";
        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 150) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((a) => {
            a.classList.remove("active");
            if (a.getAttribute("href").includes(current)) {
                a.classList.add("active");
            }
        });
    });

    // 5. أنميشن الماوس (Parallax + Tilt) - مدمجة للأداء
    document.addEventListener('mousemove', (e) => {
        const xPos = e.clientX / window.innerWidth;
        const yPos = e.clientY / window.innerHeight;

        // بارالاكس الأيقونات العائمة (Hero)
        const icons = document.querySelectorAll('.floating-icons i');
        icons.forEach(icon => {
            icon.style.transform = `translate(${xPos * 40}px, ${yPos * 40}px)`;
        });

        // بارالاكس صور سكشن (من نحن)
        const mainImg = document.querySelector('.main-img-holder img');
        const smallImg = document.querySelector('.small-img-holder');
        const moveX = (e.clientX * -0.01);
        const moveY = (e.clientY * -0.01);

        if(mainImg) mainImg.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        if(smallImg) smallImg.style.transform = `translate(${moveX * -1.5}px, ${moveY * -1.5}px)`;
    });

    // 6. تأثير الـ Tilt للكروت (خدماتنا)
    const cards = document.querySelectorAll('.card-front');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 12;
            const rotateY = (centerX - x) / 12;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
        });
    });
    // ميزة تكبير الصور (Lightbox)
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("fullImage");
    const closeBtn = document.querySelector(".close-modal");
    const galleryItems = document.querySelectorAll(".gallery-item img");

    galleryItems.forEach(img => {
        img.addEventListener("click", () => {
            modal.style.display = "block";
            modalImg.src = img.src;
            document.body.style.overflow = 'hidden'; // منع السكرول عند التكبير
        });
    });

    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
        document.body.style.overflow = 'auto';
    });

    window.addEventListener("click", (e) => {
        if (e.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = 'auto';
        }
    });

});