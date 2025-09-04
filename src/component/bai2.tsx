import React from "react";
import { Form } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Bai2() {
  return (
    <div className="p-3" style={{ width: "300px" }}>
      <Form.Control
        size="lg"
        type="text"
        placeholder="Input cỡ lớn"
        className="mb-2"
      />
      <Form.Control
        type="text"
        placeholder="Input cỡ trung bình"
        className="mb-2"
      />
      <Form.Control size="sm" type="text" placeholder="Input cỡ bé" />
    </div>
  );
}
