import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';

function Footer() {
  return (
    <footer
      className="bg-dark text-light pt-4 mt-5"
      style={{ fontSize: "14px" }}
    >
      <Container>
        <Row>
          {/* About */}
          <Col md={3} sm={6} className="mb-3">
            <h5>About Us</h5>
            <ul className="list-unstyled">
              <li>Careers</li>
              <li>Blog</li>
              <li>Press</li>
              <li>Corporate Info</li>
            </ul>
          </Col>

          {/* Help */}
          <Col md={3} sm={6} className="mb-3">
            <h5>Help</h5>
            <ul className="list-unstyled">
              <li>Payments</li>
              <li>Shipping</li>
              <li>Cancellation</li>
              <li>Returns</li>
            </ul>
          </Col>

          {/* Policy */}
          <Col md={3} sm={6} className="mb-3">
            <h5>Policy</h5>
            <ul className="list-unstyled">
              <li>Return Policy</li>
              <li>Terms of Use</li>
              <li>Security</li>
              <li>Privacy</li>
            </ul>
          </Col>

          {/* Social Media */}
          <Col md={3} sm={6} className="mb-3">
            <h5>Connect</h5>
            <div className="d-flex gap-3">
              <a href="#" className="text-light">
                <FaFacebook size={20} />
              </a>
              <a href="#" className="text-light">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-light">
                <FaInstagram size={20} />
              </a>
              <a href="#" className="text-light">
                <FaYoutube size={20} />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="bg-light" />
        <Row>
          <Col className="text-center py-2">
            © {new Date().getFullYear()} MyEcommerce. All rights reserved.
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
