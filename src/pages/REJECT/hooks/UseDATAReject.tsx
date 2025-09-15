import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { callApi } from "../funcs/callApi";
import dayjs, { Dayjs } from "dayjs";
import React from "react";

interface Data_table_detai {
  output_date: string;
  pd_name: string;
  lot_no: string;
  total_input_qty: number;
  total_scrap_qty: number;
  total_reject_qty: number;
  total_good_qty: number;
  reject_code: string;
  reject_desc: string;
  reject_qty: number;
}
interface Dataproduct_detai {
  pd_name: string
}


const DATAReject = () =>{
  const data_factory = ["K1" , "P1"];
  const [select_factory, setSelect_factory] = useState<string>("");
  const [date, setdate] = React.useState<Dayjs | null>(null);
  const [select_product, setSelect_product] = React.useState<{
    pd_name: string;
  } | null>(null);
  const [dataproduct, setdataproduct] = useState<Dataproduct_detai[]>([]);

  const [data_table_detail, setData_table_detail] = useState<Data_table_detai[]>([]);

   useEffect(() => {
    if (!select_factory) return;
     const url = "http://10.17.86.83:8000/api/smart_P1/get_factory_reject_p1/";

     Get_data(url, { factory: select_factory }, setSelect_factory);
   }, [select_factory]);


  useEffect(() => {
    if (!select_factory) return;
    const url = "http://10.17.86.83:8000/api/smart_P1/get_all_reject_p1/";
    const canFetch =
      (select_factory && select_product) || // factory + product
      (select_factory && date); // factory + date

     if (!canFetch) return;

    const params: any = { factory: select_factory };
    if (select_product) params.name = select_product;
    if (date) params.join_date = date;

    Get_data(url, params, setData_table_detail);
  }, [select_factory, select_product, date]);

  const Get_data = async (url:string, params: any, setData: any) => {
    
      const res = await callApi<any>({
        method: "POST",
        url,
        params 
      });
      if (res.status === 'OK'){
        setData(res.data);
      } 
      
  
    
  }

  return {
    data_table_detail,
    select_factory,
    setSelect_factory,
    data_factory,
    date,
    setdate,
    select_product,
    setSelect_product,
    dataproduct,
  };
}

export default DATAReject;
