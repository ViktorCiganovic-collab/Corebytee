import React, { useState } from "react";
import "../css/privacypolicy.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { contactSections } from "../services/contact";
import { FiCheck } from "react-icons/fi";

const Contact = () => {
  const [text, setText] = useState(contactSections[0]?.values ?? []);
  const [active, setActive] = useState(0);

  const setSection = (item) => {
    switch (item) {
      case 0:
        setText(contactSections[0].values);
        break;
      case 1:
        setText(contactSections[1].values);
        break;
      case 2:
        setText(contactSections[2].values);
        break;
      default:
        setText(contactSections[0].values);
        break;
    }
    setActive(item);
  };

  return (
    <div className="privacypolicyPage w-100">
      <Row className="d-flex flex-column flex-md-row justify-content-center gap-1">
        <Col md={6} xs={10}>
          <section className="infoBox">
            <h3>Contact Us</h3>
            <span className="infoSubtitle">
              Have a question about a product, build compatibility, or an existing order? Our team is here to help.
            </span>

            {contactSections.map((section, index) => (
              <h6
                key={index}
                onClick={() => setSection(index)}
                className={`infoDetail d-flex align-items-center gap-2 p-3 rounded-3 ${
                  active === index ? "isActive" : ""
                }`}
              >
                <span>{section.key}</span>
                {active === index && <FiCheck size={16} className="flex-shrink-0" />}
              </h6>
            ))}
          </section>
        </Col>

        <Col md={5} xs={10}>
          <section className="infoBox2">
            {text.map((line, i) => (
              <p className="infoDetail p-3 rounded-3" key={i}>
                {line}
              </p>
            ))}
          </section>
        </Col>
      </Row>
    </div>
  );
};

export default Contact;