import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import {Link} from 'react-router-dom';
import { FiMapPin } from 'react-icons/fi';
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { BsCart3 } from 'react-icons/bs';
import { useContext } from 'react';
import { GlobalContext } from '../services/Globalprovider';
import logo from '../media/Designer.png';
import '../css/menu.css';

function Menu({ cartCount = 0, onCartClick }) {

  const { Total_quantity, category, setCategory, Total_favorites } = useContext(GlobalContext);

  return (
    <Navbar fixed="top" expand="lg" bg="" data-bs-theme="dark" className="cb-navbar">
      <Container className="cb-navbar__container">
        <Navbar.Brand as={Link} to="/">
          <img src={logo} alt="Corebyte" className="logo" />
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto align-items-lg-center gap-lg-1">
            {/* <Nav.Link>Home</Nav.Link> */}
            <Nav.Link as={Link} to="/catalogue">Products</Nav.Link>
            <NavDropdown title="Categories" id="basic-nav-dropdown">
              <NavDropdown.Item onClick={() => setCategory('Computers & tablets')} as={Link} to="/catalogue">Laptops</NavDropdown.Item>
              <NavDropdown.Item onClick={() => setCategory('Components')} as={Link} to="/catalogue">Components</NavDropdown.Item>
              <NavDropdown.Item onClick={() => setCategory('Image & audio')} as={Link} to="/catalogue">Audio</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item as={Link} to="/deals">Deals</NavDropdown.Item>
            </NavDropdown>

            <Nav.Link
              as={Link} to="/find-store"
              className="cb-store-link d-inline-flex align-items-center gap-1"
            >
              <FiMapPin className="cb-store-icon" size={16} aria-hidden="true" />
              <span>Find store</span>
            </Nav.Link>
          </Nav>

          <Nav className="ms-auto align-items-lg-center gap-lg-2">
            <Nav.Link as={Link} to="/customerservice">Customer Service</Nav.Link>

            <Nav.Link
              as={Link} to="/checkout"
              className="cb-cart-link d-inline-flex align-items-center gap-2"
              onClick={(e) => {
                if (onCartClick) {
                  e.preventDefault();
                  onCartClick();
                }
              }}
              
            >
              <div style={{ position: 'relative', display: 'inline-block' }}>
              <BsCart3 className="cb-cart-icon" size={18} aria-hidden="true" />
              <span className={`cb-cart-badge ${Total_quantity !== 0 ? 'badge' : ''}`}>{Total_quantity() !== 0 && Total_quantity()}</span>
              </div>
            </Nav.Link>
            
            <Nav.Link as={Link} to="/whishlist">
  
            <span style={{ position: "relative", display: "inline-block" }}>
              <FaRegHeart className="cb-cart-icon" size={18} aria-hidden="true" />
              <span className={`cb-cart-badge ${Total_favorites() > 0 ? "badge" : ""}`}>
                {Total_favorites() > 0 && Total_favorites()}
              </span>
            </span>
          </Nav.Link>

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}



export default Menu;