
 document.addEventListener('DOMContentLoaded', () => {
    let currentSlide = 0;
    const slides = document.querySelectorAll('.testimonial-slide');

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.classList.remove('active');
        if (i === index) {
          slide.classList.add('active');
        }
      });
    }

    function nextTestimonial() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }

    function prevTestimonial() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    }

    document.querySelector('.carousel-controls button:first-child').addEventListener('click', prevTestimonial);
    document.querySelector('.carousel-controls button:last-child').addEventListener('click', nextTestimonial);
    setInterval(nextTestimonial, 5000);
    showSlide(currentSlide);
  });