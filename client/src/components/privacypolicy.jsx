import React, { useState, useEffect, useContext } from "react";
import '../css/privacypolicy.css';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { privacyPolicySections } from '../services/legal';
import { FiCheck } from "react-icons/fi";

const PrivacyPolicy = () => {
const [text, setText] = useState(privacyPolicySections[0]?.values ?? []);
const [active, setActive] = useState(0);

const setSection = (item) => {
    switch (item) {
      case 0:
        setText(privacyPolicySections[0].values);
        break;
      case 1:
        setText(privacyPolicySections[1].values);
        break;
      case 2:
        setText(privacyPolicySections[2].values);
        break;
      case 3:
        setText(privacyPolicySections[3].values);
        break;
      case 4:
        setText(privacyPolicySections[4].values);
        break;
      default:
        setText(privacyPolicySections[0].values);
        break;
    }
    setActive(item);
  };

  return (
    <div className='privacypolicyPage w-100'>

        <Row className='d-flex flex-column flex-md-row justify-content-center gap-3'>
            <Col md={6} xs={10} >

            <section className='infoBox'>
            <h3>Privacy Policy</h3>
            <span className='infoSubtitle'>Last Updated: Last updated: December 2026</span>
          {privacyPolicySections.map((section, index) => (
              <h6
                key={index}
                onClick={() => setSection(index)}
                className={`infoDetail d-flex align-items-center justify-content-between p-3 rounded-3 ${
                  active === index ? "isActive" : ""
                }`}
              >
                <span>{section.key}</span>
                {active === index && (
                  <FiCheck size={18} className="ms-2 flex-shrink-0" />
                )}
              </h6>
            ))}

            </section>

            
            </Col>

            <Col md={5} xs={10}>
            <section className='infoBox2'>
                {text.map((line, i) => (
                    <p className="infoDetail p-3 rounded-3" key={i}>{line}</p>
                ))}

            </section>
            </Col>
        </Row>
        
        
    </div>
  )
}

export default PrivacyPolicy;