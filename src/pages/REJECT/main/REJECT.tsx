import * as React from "react";
import { Autocomplete, TextField } from "@mui/material";
//import top10 from "../hooks/UseTestDATAReject";
// import CollapsibleTable from "../components/TestTABLE";
// import { ProductRejectTable } from "../components/Test_Table";
import GridOverlayHeight from "../components/TestTABLE";
import dayjs, { Dayjs } from "dayjs";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import UseDATAReject from "../hooks/UseDATAReject";

const TEST = () => {
  const {
    data_factory,
    setSelect_factory,
    select_factory,
    select_product,
    setSelect_product,
    date,
    setdate,
    dataproduct,
    data_table_detail
  } = UseDATAReject();

  return (
    <div className="container mx-auto p-4 min-h-screen">
      <div className="grid grid-cols-9  gap-4">
        <div className="col-span-2 text-center mt-2  ">
          <Autocomplete
            disablePortal
            options={data_factory}
            value={select_factory}
            key={"factory"}
            onChange={(e, newValue) => {
              setSelect_factory(newValue ?? "");
            }}
            fullWidth
            renderInput={(params) => (
              <TextField
                {...params}
                label="Factory"
                variant="outlined"
                size="small"
                fullWidth
                slotProps={{
                  inputLabel: { shrink: true }, // << แทน InputLabelProps
                }} // << ทำให้ label ลอยขึ้น
              />
            )}
          />
        </div>
        <div className="col-span-2 col-start-3 text-center mt-2 ">
          <Autocomplete
            options={dataproduct}
            value={select_product}
            onChange={(_e, newValue) => setSelect_product(newValue)}
            getOptionLabel={(option) => option?.pd_name || ""}
            isOptionEqualToValue={(option, value) =>
              option.pd_name === value?.pd_name
            }
            fullWidth
            renderInput={(params) => (
              <TextField
                {...params}
                label="Product"
                variant="outlined"
                size="small"
                fullWidth
                slotProps={{
                  inputLabel: { shrink: true }, // << แทน InputLabelProps
                }}
              />
            )}
          />
        </div>
        <div className="col-span-2 col-start-5 text-center   ">
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DemoContainer components={["DatePicker"]}>
              <DatePicker
                label="Date picker"
                value={date}
                onChange={(newValue) => setdate(newValue)}
                slotProps={{
                  textField: {
                    variant: "outlined",
                    size: "small",
                    fullWidth: true,
                  },
                }}
              />
            </DemoContainer>
          </LocalizationProvider>
        </div>
        <div className="col-span-9  row-start-2 text-center  bg-amber-300">
          <GridOverlayHeight rows = {data_table_detail} />
        </div>
        <div className="col-span-9  text-center bg-amber-300 ">5</div>
      </div>
    </div>
  );
};
export default TEST;
