

import Carousel from 'react-bootstrap/Carousel';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Card from 'react-bootstrap/Card';
import '../css/productcarousel.css';

const slicedArray = (array, size) => {
const slicedArr = [];

for (let i = 0; i < array.length; i += size)
{slicedArr.push(array.slice(i, i + size));}
return slicedArr;
}

function GamingDesktopSlider({ products, itemsPerSlide = 4 }) {

const SlidingItems = slicedArray(products, itemsPerSlide);

return (
  <>
 
  <Carousel className='gaming-pc-slider pb-5' variant='dark'>
    {SlidingItems.map((group, idx) => (
      <Carousel.Item key={idx} className='carousel-item'>
        <Row xs={12} sm={10} md={4} lg={4} className="g-3">
          {group.map((product) => (
            <Col key={product._id || product.name}>
              <Card className="h-100">
                <Card.Img variant="top" src={product.imageUrl} alt={product.name} className="cb-slide-img" />
                <Card.Body>
                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text>{product.price} kr</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Carousel.Item>
    ))}
  </Carousel>
  </>
);
}

export default GamingDesktopSlider;