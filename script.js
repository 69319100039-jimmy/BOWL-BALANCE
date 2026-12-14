document.addEventListener("DOMContentLoaded", function () {
    const mobileToggle = document.getElementById("mobileToggle");
    const navMenu = document.getElementById("navMenu");
    const header = document.querySelector(".main-header");
    const navLinks = document.querySelectorAll(".nav-link");
    const sections = document.querySelectorAll("section");
    const contactForm = document.getElementById("contactForm");
    const orderSelect = document.getElementById("orderSelect");

    // 1. Mobile Menu Toggle
    mobileToggle.addEventListener("click", function () {
        mobileToggle.classList.toggle("active");
        navMenu.classList.toggle("active");
    });

    // ปิดเมนูเมื่อคลิกลิงก์ (บนมือถือ)
    navLinks.forEach(link => {
        link.addEventListener("click", function () {
            mobileToggle.classList.remove("active");
            navMenu.classList.remove("active");
        });
    });

    // 2. Header Style on Scroll
    window.addEventListener("scroll", function () {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }

        // Active Link on Scroll
        let currentSectionId = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute("id");
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === `#${currentSectionId}`) {
                    link.classList.add("active");
                }
            });
        }
    });

    // 3. CTA Quick Order Trigger (เมื่อกดปุ่มสั่งซื้อตามการ์ดสินค้า)
    const orderTriggers = document.querySelectorAll(".order-trigger");
    orderTriggers.forEach(button => {
        button.addEventListener("click", function (e) {
            const productName = this.getAttribute("data-product");
            if (productName && orderSelect) {
                orderSelect.value = productName;
            }
            
            // เลื่อนไปที่ฟอร์มติดต่อ
            const contactSection = document.getElementById("contact");
            if (contactSection) {
                e.preventDefault();
                contactSection.scrollIntoView({ behavior: "smooth" });
                
                // ให้ focus ที่ฟอร์มเพื่อให้ผู้ใช้พร้อมกรอก
                setTimeout(() => {
                    document.getElementById("fullName").focus();
                }, 800);
            }
        });
    });

    // 4. Contact Form Submission Handling
    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("fullName").value.trim();
            const phone = document.getElementById("phone").value.trim();
            const product = orderSelect.value;
            const message = document.getElementById("message").value.trim();

            if (!name || !phone) {
                alert("กรุณากรอกชื่อและเบอร์โทรศัพท์");
                return;
            }

            // แสดงแจ้งเตือนผลสำเร็จอย่างเป็นมิตร
            let successMessage = `ขอบคุณคุณ ${name} ที่สนใจ BOWL & BALANCE!\n\nเราได้รับข้อมูลสั่งซื้อ/สอบถามเมนู: "${product || 'สอบถามทั่วไป'}" เรียบร้อยแล้ว เจ้าหน้าที่จะติดต่อกลับที่เบอร์ ${phone} โดยเร็วที่สุดเพื่อยืนยันออเดอร์`;
            alert(successMessage);

            // รีเซ็ตฟอร์ม
            contactForm.reset();
        });
    }
});