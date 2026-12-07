import React, { useState } from "react";
import "../css/privacypolicy.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { termsAndConditionsSections } from "../services/Termsandconditions";
import { FiCheck } from "react-icons/fi";

const TermsAndConditions = () => {
  const [text, setText] = useState(termsAndConditionsSections[0]?.values ?? []);
  const [active, setActive] = useState(0);

  const setSection = (item) => {
    switch (item) {
      case 0:
        setText(termsAndConditionsSections[0].values);
        break;
      case 1:
        setText(termsAndConditionsSections[1].values);
        break;
      case 2:
        setText(termsAndConditionsSections[2].values);
        break;
      case 3:
        setText(termsAndConditionsSections[3].values);
        break;
      case 4:
        setText(termsAndConditionsSections[4].values);
        break;
      default:
        setText(termsAndConditionsSections[0].values);
        break;
    }
    setActive(item);
  };

  return (
    <div className="privacypolicyPage w-100">
      <Row className="d-flex flex-column flex-md-row justify-content-center gap-3">
        <Col md={6} xs={10}>
          <section className="infoBox">
            <h3>Terms & Conditions</h3>
            <span className="infoSubtitle">
              Please read these terms carefully before placing an order with Corebyte.
            </span>
            {termsAndConditionsSections.map((section, index) => (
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

export default TermsAndConditions;