import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import '../css/firstslider.css';

const slides = [
    {
    id: 'audio',
    src: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1600&q=80',
    alt: 'Audio gear',
    title: 'Studio & Gaming Audio',
    text: 'Clear sound, low latency, and all-day comfort.',
    cta: 'Browse Audio',
    href: '#audio',
  },
      {
    id: 'desktops',
    src: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=1600&q=80',
    alt: 'Desktop setup',
    title: 'Custom PC & Hardware',
    text: 'Upgrade your rig with fast components and crisp displays.',
    cta: 'Shop Components',
    href: '#components',
  },
  {
    id: 'laptops',
    src: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1600&q=80',
    alt: 'Laptops and workstations',
    title: 'Next-Gen Laptops',
    text: 'High-performance machines built for work and gaming.',
    cta: 'Explore Laptops',
    href: '#laptops',
  },  
];

function Slider() {
  return (
    <Carousel fade interval={1500} className="cb-slider">
      {slides.map((slide, index) => (
        <Carousel.Item key={slide.id} className="cb-slide-item">
          <img
            className="d-block w-100 cb-slide-img"
            src={slide.src}
            alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
          <Carousel.Caption className="cb-slide-caption text-start">
            <h3>{slide.title}</h3>
            <p>{slide.text}</p>
            
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Slider;