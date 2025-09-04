import React from "react";
import { Alert } from "antd";

export default function Bai5() {
  return (
    <>

      <Alert
        style={{ backgroundColor: "#d1e7dd", border: "none" }}
        message="thêm tài khoản thành công"
        type="warning"
        closable
      />
      <br />
      <br />
      <Alert
        style={{ backgroundColor: "#f8d7da", border: "none" }}
        message="thêm tài khoản thất bại"
        type="warning"
        closable
      />
      <br />

      
      <br />
      <Alert
        style={{ backgroundColor: "##fff3cd", border: "none" }}
        message="tên k được để trống"
        type="warning"
        closable
      />
      <br />
    </>
  );
}
