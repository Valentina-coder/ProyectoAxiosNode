import React from "react";
import { Table, Tag, Card } from "antd";

const dataSource = [
  { key: "1", name: "Monitor", price: 49990, stock: 12 },
  { key: "2", name: "Teclado", price: 19990, stock: 30 },
];

const columns = [
  {
    title: "Nombre",
    dataIndex: "name",
    key: "name",
  },
  {
    title: "Precio",
    dataIndex: "price",
    key: "price",
    render: (value: number) => `$${value.toLocaleString()}`,
  },
  {
    title: "Stock",
    dataIndex: "stock",
    key: "stock",
    render: (value: number) => (
      <Tag color={value > 10 ? "green" : "volcano"}>{value}</Tag>
    ),
  },
];

const TablaProductos: React.FC = () => {
  return (
    <Card style={{ boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }} bordered={false}>
      <Table dataSource={dataSource} columns={columns} pagination={false} />
    </Card>
  );
};

export default TablaProductos;
