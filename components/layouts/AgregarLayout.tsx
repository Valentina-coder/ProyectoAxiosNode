import React from "react";
import { Layout, Typography, Card } from "antd";
import HeaderApp from "components/organisms/HeaderApp";
import FormAgregar from "components/organisms/FormAgregar";

const { Content } = Layout;
const { Title } = Typography;

const AgregarLayout: React.FC = () => {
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
          <Title level={3} style={{ textAlign: "center" }}>
            Agregar Nuevo Producto
          </Title>
          <FormAgregar />
        </Card>
      </Content>
    </Layout>
  );
};

export default AgregarLayout;
