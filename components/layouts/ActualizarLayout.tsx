import React from "react";
import { Layout, Typography, Card, Space } from "antd";
import HeaderApp from "components/organisms/HeaderApp";
import DropdownProductos from "components/molecules/DropdownProductos";
import FormActualizar from "components/organisms/FormActualizar";

const { Content } = Layout;
const { Title } = Typography;

const ActualizarLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: "100vh", backgroundColor: "#f5f7fa" }}>
      <HeaderApp />
      <Content
        style={{
          padding: "40px 80px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <Card
          style={{ width: 600, boxShadow: "0 4px 10px rgba(0,0,0,0.1)" }}
          bordered={false}
        >
          <Space direction="vertical" style={{ width: "100%" }}>
            <Title level={3} style={{ textAlign: "center" }}>
              Actualizar Producto
            </Title>
            <DropdownProductos />
            <FormActualizar />
          </Space>
        </Card>
      </Content>
    </Layout>
  );
};

export default ActualizarLayout;
