import React, { useState } from "react";
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from "react-router-dom";
import axios from "axios";
import "../css/customerservice.css";
import Form from 'react-bootstrap/Form';
import { customerServiceData } from "../services/CustomerServiceData";


const Customerservice = () => {

const [firstName, setFirstName] = useState("");
const [email, setEmail] = useState("");
const [phoneNumber, setPhoneNumber] = useState("");
const [question, setQuestion] = useState("");
const [success, setSuccess] = useState(false);
const [sending, setSending] = useState(false);
const API_URL = "https://corebyte-tmf2.onrender.com/products";
const [isHovered, setIsHovered] = useState(false);
const [showItem, setShowItem] = useState("");

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
    setSending(true);
    const payLoad = {
    name: firstName,
    email,
    phonenumber: phoneNumber,
    question
    }
    const res = await axios.post(`${API_URL}/send-query`,  payLoad);

    if (res.status === 201 || res.status === 200) {
      setFirstName("");
      setEmail("");
      setPhoneNumber("");
      setQuestion("");      
      setSuccess(true);
    }
    }

    catch (err) {
    console.error("Error sending query:", err);
    } 
    finally {
        setSending(false);
    }
}

const showTooltip = (place) => {
setIsHovered(true);
setShowItem(place);
}

  return (
    <section>

        <Row className="d-flex flex-row justify-content-center">

        <Col sm={5} xs={12}>
        <aside className="menuNavigation d-flex flex-column p-3">

        {Object.keys(customerServiceData).map((item, index) => (
          <p key={index} onMouseEnter={() => showTooltip(index)} onMouseLeave={() => setIsHovered(false)} className="menuItem">
            {item}</p>
        ))}      
        {isHovered && (
            <div className="toolTip">
              <h4>{Object.values(customerServiceData)[showItem]?.title}</h4>
              <p>{Object.values(customerServiceData)[showItem]?.summary}</p>
                      <ul>
              {Object.values(customerServiceData)[showItem]?.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
            </div>
          )}
        </aside>
        </Col>

        <Col sm={7}>
  <div className="formQueries p-3 p-md-4">
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-2 mb-md-3" controlId="formFirstName">
        <Form.Label>Name</Form.Label>
        <Form.Control
          type="text"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          placeholder="Your name"
          required
        />
      </Form.Group>

      <Form.Group className="mb-2 mb-md-3" controlId="formEmail">
        <Form.Label>Email</Form.Label>
        <Form.Control
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
          required
        />
      </Form.Group>

      <Form.Group className="mb-2 mb-md-3" controlId="formPhoneNumber">
        <Form.Label>Phone number</Form.Label>
        <Form.Control
          type="tel"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          placeholder="Enter phone number"
          required
        />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formQuestion">
        <Form.Label>Question</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Write your question or inquiry..."
          required
        />
      </Form.Group>
      <button type="submit" className="btn btn-success w-100 mt-2" disabled={sending}>
  {sending ? "Sending..." : "Send Inquiry"}
</button>

      {sending && (<p className="green-glow mt-3">Sending...</p>)}
      {success && (<p className="green-glow mt-3">We have received your message - we will get back to you</p>)}
    </Form>
  </div>
</Col>
        </Row>

    </section>
  )
}

export default Customerservice