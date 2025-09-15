// GridOverlayHeight.tsx
import * as React from "react";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";
import { styled } from "@mui/material/styles";

// overlay เหมือนเดิม…
const StyledGridOverlay = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  height: "100%",
  "& .no-rows-primary": {
    fill: "#3D4751",
    ...theme.applyStyles("light", {
      fill: "#AEB8C2",
    }),
  },
  "& .no-rows-secondary": {
    fill: "#1D2126",
    ...theme.applyStyles("light", {
      fill: "#E8EAED",
    }),
  },
}));

function CustomNoRowsOverlay() {
  return (
    <StyledGridOverlay>
      {/* svg */}
      <Box sx={{ mt: 2 }}>No rows</Box>
    </StyledGridOverlay>
  );
}

// ประกาศ type ของ row ให้ตรงกับ API
interface DataTableRow {
  output_date: string;
  prd_name: string;
  lot_no: string;
  total_input_qty: number;
  total_scrap_qty: number;
  total_reject_qty: number;
  total_good_qty: number;
  reject_code: string;
  reject_desc: string;
  reject_qty: number;
}

export default function GridOverlayHeight({ rows }: { rows: DataTableRow[] }) {
  return (
    <Box sx={{ width: "100%", display: "flex", flexDirection: "column" }}>
      <DataGrid
        columns={[
          { field: "output_date", headerName: "Date", width: 210 },
          { field: "prd_name", headerName: "Product", width: 180 },
          { field: "lot_no", headerName: "Lot No", width: 150 },
          { field: "total_input_qty", headerName: "Input Qty", width: 100 },
          { field: "total_scrap_qty", headerName: "Scrap Qty", width: 100 },
          { field: "total_reject_qty", headerName: "Reject Qty", width: 100 },
          { field: "total_good_qty", headerName: "Good Qty", width: 110 },
          { field: "reject_code", headerName: "Reject Code", width: 100 },
          { field: "reject_desc", headerName: "Reject Desc", width: 220 },
          { field: "reject_qty", headerName: "Reject Qty", width: 100 },
        ]}
        // ใส่ id ให้แต่ละแถว
        rows={rows.map((row, index) => ({ id: index, ...row }))}
        disableColumnResize
        sx={{ flex: 1 }}
        slots={{ noRowsOverlay: CustomNoRowsOverlay }}
      />
    </Box>
  );
}
