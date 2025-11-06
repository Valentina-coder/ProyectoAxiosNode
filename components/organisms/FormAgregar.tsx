import { Button, Form, Input, InputNumber } from "antd";
import React from "react";

const layout = { labelCol: { span: 8 }, wrapperCol: { span: 16 } };

const FormAgregar: React.FC = () => {
  const onFinish = (values: any) => {
    console.log("Producto agregado:", values);
  };

  return (
    <Form
      {...layout}
      name="form-agregar"
      onFinish={onFinish}
      layout="vertical"
      style={{ marginTop: 20 }}
    >
      <Form.Item
        name={["producto", "nombre"]}
        label="Nombre del Producto"
        rules={[{ required: true, message: "Ingrese el nombre del producto" }]}
      >
        <Input placeholder="Ej: Monitor LED 24”" />
      </Form.Item>

      <Form.Item
        name={["producto", "precio"]}
        label="Precio"
        rules={[{ required: true, message: "Ingrese el precio del producto" }]}
      >
        <InputNumber
          style={{ width: "100%" }}
          prefix="$"
          min={0}
          placeholder="Ej: 49990"
        />
      </Form.Item>

      <Form.Item
        name={["producto", "stock"]}
        label="Stock disponible"
        rules={[{ required: true, message: "Ingrese la cantidad en stock" }]}
      >
        <InputNumber style={{ width: "100%" }} min={0} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Agregar Producto
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormAgregar;
