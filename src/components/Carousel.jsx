import { useState } from 'react';

function Carousel(props) {
  const [current, setCurrent] = useState(0);
  const slides = props.slides;

  function nextSlide() {
    if (current === slides.length - 1) {
      setCurrent(0);
    } else {
      setCurrent(current + 1);
    }
  }

  function prevSlide() {
    if (current === 0) {
      setCurrent(slides.length - 1);
    } else {
      setCurrent(current - 1);
    }
  }

  return (
    <div className="relative bg-gray-800 text-white rounded-lg">
      <div className="carousel-slide p-8">
        <h2 className="text-3xl font-bold text-orange-500">{slides[current].title}</h2>
        <p className="mt-3">{slides[current].text}</p>
      </div>

      <button onClick={prevSlide} className="absolute left-3 top-1/2 -translate-y-1/2 text-3xl">‹</button>
      <button onClick={nextSlide} className="absolute right-3 top-1/2 -translate-y-1/2 text-3xl">›</button>

      <p className="text-center pb-4 text-gray-400">{current + 1} / {slides.length}</p>
    </div>
  );
}

export default Carousel;
