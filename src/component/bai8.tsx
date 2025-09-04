import React from "react";
import { Form, Input, Button, Select, Row, Col, Typography } from "antd";

const { Title } = Typography;
const { Option } = Select;

export default function Bai8() {
  return (
    <div style={{ width: 500, margin: "50px auto", padding: 20, border: "1px solid #ddd", borderRadius: 8 }}>
      <Title level={3} style={{ textAlign: "center" }}>
        Đăng ký tài khoản
      </Title>
      <Form layout="vertical" >
        <Row gutter={16}>
          <Col span={12}>
            <Form.Item label="Email" name="email" rules={[{ required: true, message: "Vui lòng nhập email" }]}>
              <Input placeholder="Nhập email" />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="Mật khẩu" name="password" rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}>
              <Input.Password placeholder="Nhập mật khẩu" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item label="Họ và tên" name="fullname" rules={[{ required: true, message: "Vui lòng nhập họ tên" }]}>
          <Input placeholder="Ví dụ: Nguyễn Văn A" />
        </Form.Item>

        <Form.Item label="Địa chỉ" name="address">
          <Input placeholder="Ví dụ: Thanh Xuân, Hà Nội" />
        </Form.Item>
        <Row gutter={16}>
          <Col span={8}>
            <Form.Item label="Thành phố" name="city">
              <Select placeholder="Chọn thành phố">
                <Option value="hanoi">Hà Nội</Option>
                <Option value="hcm">TP.HCM</Option>
                <Option value="danang">Đà Nẵng</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item label="Quận" name="district">
              <Select placeholder="Chọn quận">
                <Option value="thanhxuan">Thanh Xuân</Option>
                <Option value="caugiay">Cầu Giấy</Option>
                <Option value="badinh">Ba Đình</Option>
              </Select>
            </Form.Item>
          </Col>
          <Col span={8}>
            <Form.Item label="Mã bưu điện" name="zipcode">
              <Input placeholder="VD: 100000" />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item>
          <Button type="primary" htmlType="submit" block>
            Submit
          </Button>
        </Form.Item>
      </Form>
    </div>
  );
}
