import { useState, useEffect } from "react";
import { FactoryOption, ProductOption } from "./interface";

const UseManage = () => {
  const [Option_factory, setOption_factory] = useState<FactoryOption[]>([
    {
      factory: "A1",
    },
    {
      factory: "K1",
    },
    {
      factory: "P1",
    },
  ]);
  const [Select_factory, setSelect_factory] = useState<string>("");

  const [Option_product, setOption_product] = useState<ProductOption[]>([
    {
      message: "A",
    },
    {
      message: "B",
    },
    {
      message: "C",
    },
  ]);
  const [Select_product, setSelect_product] = useState<string>("");



  
  return {
    Option_factory,
    Option_product,
    Select_factory,
    setOption_product,
    Select_product,
    setSelect_product,
    setSelect_factory,
  };
};

export default UseManage;


