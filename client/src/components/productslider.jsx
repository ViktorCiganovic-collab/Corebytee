import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import '../css/slider.css';
import { GlobalContext } from "../services/Globalprovider";
import { Link } from 'react-router-dom';
import React, { useState, useEffect, useContext } from 'react';

const chunkArray = (array, size) => {
  const safeSize = Math.max(1, size);
  const chunked = [];
  for (let i = 0; i < array.length; i += safeSize) {
    chunked.push(array.slice(i, i + safeSize));
  }
  return chunked;
};

const useIsMobile = (breakpoint = 768) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < breakpoint : false
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(`(max-width: ${breakpoint - 1}px)`);
    const handleChange = (e) => setIsMobile(e.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [breakpoint]);

  return isMobile;
};

function Productslider({ slides = [], itemsPerSlide = 4 }) {
  const isMobile = useIsMobile(768);
  const effectiveItemsPerSlide = isMobile ? 1 : itemsPerSlide;

  // Na mobilnom 1 kartica po slajdu, na većim ekranima po itemsPerSlide (npr. 4 ili 5)
  const slideGroups = chunkArray(slides, effectiveItemsPerSlide);
  const { setCategory } = useContext(GlobalContext);

  return (
    <Carousel interval={3000} wrap={false} className="cb-slider pb-5 mb-4" variant="dark">
      {slideGroups.map((group, groupIndex) => (
        <Carousel.Item key={groupIndex} className="cb-slide-item">
          <Row className="g-3 justify-content-center px-3 px-md-4">
            {group.map((slide, itemIndex) => (
              <Col
                key={slide.id ?? slide._id ?? itemIndex}
                xs={12}
                sm={isMobile ? 12 : 6}
                md={itemsPerSlide === 5 ? undefined : 3}
                className={
                  !isMobile && itemsPerSlide === 5 ? 'col-lg-5-cards' : ''
                }
                onClick={() => setCategory(slide)}
                as={Link}
                to="/catalogue"
              >
                <Card className="h-100 border-0 shadow-sm cb-category-card">
                  <div className="cb-img-wrapper">
                    <Card.Img
                      variant="top"
                      src={slide.imageUrl}
                      alt={slide.name}
                      className="cb-slide-img"
                      loading={groupIndex === 0 ? 'eager' : 'lazy'}
                    />
                  </div>
                  <Card.Body className="d-flex flex-column justify-content-between text-center">
                    <Card.Title className="fs-6 fw-bold">{slide.name}</Card.Title>
                    {slide.ctaLabel && (
                      <Button variant="outline-dark" size="sm" className="mt-2">
                        {slide.ctaLabel}
                      </Button>
                    )}
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default Productslider;