import React from "react";
import { Layout } from "antd";
import HeaderApp from "../organisms/HeaderApp";
import TablaProductos from "../organisms/TablaProductos";

const { Content } = Layout;

const ProductosLayout: React.FC = () => {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <HeaderApp />
      <Content style={{ padding: "2rem" }}>
        <TablaProductos />
      </Content>
    </Layout>
  );
};

export default ProductosLayout;
