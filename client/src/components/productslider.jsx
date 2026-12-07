import Carousel from 'react-bootstrap/Carousel';
import Button from 'react-bootstrap/Button';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import '../css/slider.css';
import { GlobalContext } from "../services/Globalprovider";
import {Link} from 'react-router-dom';
import React, { useState, useContext } from 'react';

const chunkArray = (array, size) => {
  const chunked = [];
  for (let i = 0; i < array.length; i += size) {
    chunked.push(array.slice(i, i + size));
  }
  return chunked;
};

function Productslider({ slides = [], itemsPerSlide = 4 }) {
  // Grupisanje slajdova (npr. po 4 ili 5 kategorija)
  const slideGroups = chunkArray(slides, itemsPerSlide);
  const { category, setCategory } = useContext(GlobalContext);

  return (
    <Carousel interval={3000} wrap={false} className="cb-slider pb-5" variant="dark">
      {slideGroups.map((group, groupIndex) => (
        <Carousel.Item key={groupIndex} className="cb-slide-item">
          <Row className="g-3 justify-content-center px-4">
            {group.map((slide, itemIndex) => (
              <Col
                key={slide.id ?? slide._id ?? itemIndex}
                xs={12}
                sm={6}
                md={itemsPerSlide === 5 ? undefined : 3}
                className={itemsPerSlide === 5 ? 'col-lg-5-cards' : ''}
                onClick={() => setCategory(slide)}
                as={Link} to="/catalogue"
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
