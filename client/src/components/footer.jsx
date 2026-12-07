
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import "../css/footer.css";
import logo from "../media/Designer.png";

function Footer() {
  return (
    <footer className="cb-footer text-white mt-auto py-4">
      <Container>
        <Row className="align-items-center gy-3">
          <Col md={6}>
            <div className="d-flex align-items-center gap-2 mb-1">
              <img
                src={logo}
                alt="Corebyte logo"
                className="cb-footer-logo"
              />
              <span className="fw-semibold">Corebyte</span>
            </div>
            <p className="mb-0 small text-secondary">
              &copy; {new Date().getFullYear()} Corebyte Tech Ltd. All rights reserved.
            </p>
          </Col>

          <Col md={6} className="text-md-end">
            <div className="cb-footer-links">
              <Link to="/legal-info" >Privacy Policy</Link>
              <span className="cb-sep">|</span>
              <Link to="/terms-and-conditions">Terms &amp; Conditions</Link>
              <span className="cb-sep">|</span>
              <Link to="/shipping-and-returns">Shipping &amp; Returns</Link>
              <span className="cb-sep">|</span>
              <Link to="/contact-section">Contact</Link>
            </div>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;