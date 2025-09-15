import { useEffect, useState } from "react";
import { Data_option_factory } from "../funcs/type";

const data_factory = [{ factory: "K1" }, { factory: "P1" }];

const data_product = [{ product: "A" }, { product: "B" }];
const Managedata = () => {
  const [selectfactory, setSelectfactory] = useState<string>("");
  const [option_data_factory, setOption_data_factory] = useState<
    Data_option_factory[]
  >([]);

  const [selectProduct, setSelectProduct] = useState<string>("");
  const [option_data_Product, setOption_data_Product] = useState<any[]>([]);

  useEffect(() => {
    setOption_data_factory(data_factory);
    setOption_data_Product(data_product);
  }, []);
  useEffect(() => {
    console.log(selectfactory);
  }, [selectfactory]);

  return {
    selectfactory,
    setSelectfactory,
    option_data_factory,
  };
};
export default Managedata;
