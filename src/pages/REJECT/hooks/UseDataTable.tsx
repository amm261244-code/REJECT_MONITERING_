import { ArrowUpFromDot, Factory } from "lucide-react";
import { useState, useEffect } from "react";
import { FactoryOption, ProductOption } from "./interface";
import { callApi } from "../funcs/callApi";


const UseDataTable = (Select_factory: string, Select_product: string
) => {
  const [data, setdata] = useState<any>([]);

  // useEffect(() => {
  //   if (Select_factory && Select_product) {
  //     console.log("GET DATA");
  //     const fakeProducts = Array.from({ length: 10 }, (_, index) => ({
  //       id: index + 1,
  //       product: `Product ${index + 1}`,
  //       Factory: "TEST TEST",
  //     }));
  //     setdata(fakeProducts);
  //   } else {
  //     setdata([]);
  //   }
  // }, [Select_factory, Select_product]);
    useEffect(() => {
      (async () => {
        const res = await callApi({
          method: "POST",
          url: "http://10.17.86.83:8000/api/smart_P1/get_product_reject_p1/",
        });
        if(res.status === 'OK'){
          setdata(res.data)
        }
      })();
    }, []);

    useEffect(()=>{
      console.log(data)

    },[data])
  return {
    data,
  };
};

export default UseDataTable;
