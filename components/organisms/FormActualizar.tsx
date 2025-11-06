import { Button, Form, Input, InputNumber } from "antd";
import React from "react";

const FormActualizar: React.FC = () => {
  const onFinish = (values: any) => {
    console.log("Producto actualizado:", values);
  };

  return (
    <Form
      name="form-actualizar"
      onFinish={onFinish}
      layout="vertical"
      style={{ marginTop: 20 }}
    >
      <Form.Item
        name={["producto", "nombre"]}
        label="Nuevo Nombre"
        rules={[{ required: true, message: "Ingrese el nuevo nombre" }]}
      >
        <Input placeholder="Ej: Teclado mecánico " />
      </Form.Item>

      <Form.Item
        name={["producto", "precio"]}
        label="Nuevo Precio"
        rules={[{ required: true, message: "Ingrese el nuevo precio" }]}
      >
        <InputNumber
          style={{ width: "100%" }}
          prefix="$"
          min={0}
          placeholder="Ej: 29990"
        />
      </Form.Item>

      <Form.Item
        name={["producto", "stock"]}
        label="Stock actualizado"
        rules={[{ required: true, message: "Ingrese la cantidad actual" }]}
      >
        <InputNumber style={{ width: "100%" }} min={0} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" block>
          Actualizar Producto
        </Button>
      </Form.Item>
    </Form>
  );
};

export default FormActualizar;
