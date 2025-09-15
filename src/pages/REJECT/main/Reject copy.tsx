import DynamicAutocomplete from "../components/DynamicAutocomplete";
import Managedata from "../hooks/useManage";
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import UseDataTable from "../hooks/UseDataTable";

const Reject = () => {
    const {
      Select_factory,
      setSelect_factory,
      Option_factory,
      Option_product,
      Select_product,
      setSelect_product,
     // setOption_product,
    } = Managedata();
    const { data } = UseDataTable();

    return (
      <div className="container mx-auto ">
        <div className="grid grid-cols-6 gap-2">
          <div className="grid p-4 mt-3 w-full">
            <DynamicAutocomplete
              options={Option_factory}
              value={Select_factory}
              onChange={(e) => setSelect_factory(e)}
              label="Factory"
              optionKey="factory"
              placeholder="Select Factory"
            />
          </div>
          <div className="grid p-4 mt-3">
            <DynamicAutocomplete
              options={Option_product}
              value={Select_product}
              onChange={(e) => setSelect_product(e)}
              label="Product"
              optionKey="product"
              placeholder="Select Product"
            />
          </div>
          <div className="grid p-4 mt-3">
            <LocalizationProvider dateAdapter={AdapterDayjs}>
              <DatePicker />
            </LocalizationProvider>
          </div>
        </div>
        <div className=" grid grid-cols-1 bg-amber-300 ">
           {data}
        </div>
      </div>
    );
};

export default Reject;