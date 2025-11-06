import React from "react";
import { Menu } from "antd";
import { useLocation, useNavigate } from "react-router";
import type { MenuProps } from "antd";

const HeaderApp: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const currentPath = location.pathname === "/" ? "ver" : location.pathname.replace("/", "");

  const items: MenuProps["items"] = [
    {
      label: "Ver Productos",
      key: "ver",
    },
    {
      label: "Agregar Productos",
      key: "agregar",
    },
    {
      label: "Actualizar Productos",
      key: "actualizar",
    },
  ];

  const onClick: MenuProps["onClick"] = (e) => {
    if (e.key === "ver") navigate("/");
    else navigate(`/${e.key}`);
  };

  return (
    <Menu
      onClick={onClick}
      selectedKeys={[currentPath]}
      mode="horizontal"
      theme="light"
      items={items}
    />
  );
};

export default HeaderApp;
