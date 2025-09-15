import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

const AutocompleteUI = ({ option, keyname, label, value, setValue, width }) => {
  return (
    <Autocomplete
      disablePortal
      options={option || []}
      getOptionLabel={(option) => option?.[keyname] || ""}
      sx={{ width: width }}
      value={value}
      onChange={(_e, newValue) => {
        // Set the whole selected object OR just its property
        setValue(newValue || ""); // OR: newValue?.[keyname] || ""
      }}
      renderInput={(params) => <TextField {...params} label={label} />}
    />
  );
};

export default AutocompleteUI;
