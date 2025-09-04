import React from "react";
import Form from "react-bootstrap/Form";
export default function Bai4() {
  return (
    <div>
      <Form.Select aria-label="Default select example">
        <option>Đỗ Hồng Kỳ</option>
        <option value="1">haha</option>
        <option value="2">hihi</option>
      </Form.Select>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "baseline",
          padding:10,
        }}
      >
        <p>Cài đặt</p>
        <p>Đổi mật khẩu</p>
        <p>Đăng xuất</p>
      </div>
    </div>
  );
}
