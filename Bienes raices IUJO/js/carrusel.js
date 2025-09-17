document.addEventListener('DOMContentLoaded', () => {
  const track = document.querySelector('.carousel-track');
  const images = document.querySelectorAll('.carousel-track img');
  const slideWidth = images[0].clientWidth;
  let currentIndex = 0;

  // Función para avanzar a la siguiente diapositiva
  const nextSlide = () => {
    currentIndex = (currentIndex + 1) % images.length;
    track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
  };

  // Iniciar el movimiento automático del carrusel
  setInterval(nextSlide, 3000); // 3000 es la velocidad en milisegundos (3 segundos)
});