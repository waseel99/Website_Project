// Initialize Wow.js for animations
new WOW().init();

// Form Submission Handling
$(document).ready(function() {
    // Contact Form Submission
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        let isValid = true;
        $(this).find('input[required], textarea[required]').each(function() {
            if ($(this).val() === '') {
                isValid = false;
                $(this).addClass('is-invalid');
            } else {
                $(this).removeClass('is-invalid');
            }
        });
        
        if (isValid) {
            // Simulate form submission
            alert('شكراً لتواصلك معنا! سنرد عليك في أقرب وقت ممكن.');
            $(this).trigger('reset');
        }
    });
    
    // Login Form Submission
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        // Basic validation
        let isValid = true;
        $(this).find('input[required]').each(function() {
            if ($(this).val() === '') {
                isValid = false;
                $(this).addClass('is-invalid');
            } else {
                $(this).removeClass('is-invalid');
            }
        });
        
        if (isValid) {
            // Simulate login process
            alert('تم تسجيل الدخول بنجاح!');
            $(this).trigger('reset');
        }
    });
    
    // Service Request Forms
    window.submitServiceRequest = function(serviceId) {
        // Simulate service request submission
        alert('تم إرسال طلب الخدمة بنجاح! سنتواصل معك قريباً.');
        $('#serviceModal' + serviceId).modal('hide');
        $('#serviceForm' + serviceId).trigger('reset');
    };
    
    // Initialize image slider
    $('.wow-slider').slick({
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        rtl: true
    });
});

// Smooth scrolling for anchor links
$(document).on('click', 'a[href^="#"]', function(e) {
    e.preventDefault();
    $('html, body').animate({
        scrollTop: $($.attr(this, 'href')).offset().top
    }, 500);
});

// Add active class to current page in navigation
$(document).ready(function() {
    var currentLocation = window.location.pathname.split('/').pop();
    
    $('.navbar-nav a').each(function() {
        var linkHref = $(this).attr('href');
        
        if (linkHref === currentLocation) {
            $(this).addClass('active');
        } else {
            $(this).removeClass('active');
        }
    });
});