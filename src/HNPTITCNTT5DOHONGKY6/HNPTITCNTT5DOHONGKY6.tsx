import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  Button,
  Select,
  Row,
  Col,
  Table,
  Modal,
  Space,
} from "antd";
import type { ColumnsType } from "antd/es/table";

const { Option } = Select;

interface HoaDon {
  id: number;
  tenchuho: string;
  tien: number;
  thanhtoan: "Thanh toán" | "Chưa Thanh toán";
}

export default function HNPTITCNTT5DOHONGKY6() {
  const [form] = Form.useForm();
  const [data, setData] = useState<HoaDon[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("hoadons") || "[]");
    setData(saved);
  }, []);

  const onFinish = (values: Omit<HoaDon, "id">) => {
    const newHoaDon: HoaDon = {
      id: Date.now(),
      ...values,
      tien: Number(values.tien),
    };

    const updated = [...data, newHoaDon];
    setData(updated);
    localStorage.setItem("hoadons", JSON.stringify(updated));
    form.resetFields();
  };

  // Hàm xác nhận xóa
  const confirmDelete = () => {
    if (deleteId !== null) {
      const updated = data.filter((item) => item.id !== deleteId);
      setData(updated);
      localStorage.setItem("hoadons", JSON.stringify(updated));
      setDeleteId(null);
    }
    setIsModalVisible(false);
  };

  // Hàm hủy xóa
  const cancelDelete = () => {
    setDeleteId(null);
    setIsModalVisible(false);
  };

  const columns: ColumnsType<HoaDon> = [
    {
      title: "Tên chủ hộ",
      dataIndex: "tenchuho",
      key: "tenchuho",
    },
    {
      title: "Số tiền",
      dataIndex: "tien",
      key: "tien",
      render: (value: number) => value.toLocaleString() + " VND",
    },
    {
      title: "Trạng thái",
      dataIndex: "thanhtoan",
      key: "thanhtoan",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button
            danger
            onClick={() => {
              setDeleteId(record.id);
              setIsModalVisible(true);
            }}
          >
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (


    <div style={{ padding: 20 }}>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <h3>
          Quản lý hóa đơn tiền điện
        </h3>
      </div>

      <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}>
        <Form form={form} onFinish={onFinish} layout="vertical">
          <Row gutter={16}>
            <Col span={8}>
              <Form.Item
                name="tenchuho"
                rules={[{ required: true, message: "Nhập tên chủ hộ" }]}
              >
                <Input placeholder="Tên chủ hộ" />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name="tien"
                rules={[
                  { required: true, message: "Nhập số tiền" },
                  { pattern: /^[0-9]+$/, message: "Số tiền phải là số" },
                ]}
              >
                <Input placeholder="Số tiền (VND)" />
              </Form.Item>
            </Col>

            <Col span={8}>
              <Form.Item
                name="thanhtoan"
                rules={[{ required: true, message: "Chọn trạng thái" }]}
              >
                <Select placeholder="Chọn trạng thái">
                  <Option value="Thanh toán">Thanh toán</Option>
                  <Option value="Chưa Thanh toán">Chưa Thanh toán</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Button type="primary" htmlType="submit" block>
              Thêm hóa đơn
            </Button>
          </Form.Item>
        </Form>
      </div>

      <div style={{ marginTop: 30 }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={data}
          pagination={{ pageSize: 5 }}
        />
      </div>

      <Modal
        title="Xác nhận xóa"
        open={isModalVisible}
        onOk={confirmDelete}
        onCancel={cancelDelete}
        okText="OK"
        cancelText="Hủy"
      >
        <p>Bạn có chắc chắn muốn xóa hóa đơn này không?</p>
      </Modal>
    </div>
  );
}
