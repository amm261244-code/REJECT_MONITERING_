import { Plus, SquareMinus } from "lucide-react";
import UseCount from "../hooks/UseCount";
import UseCountOdd from "../hooks/UseCountOdd";
import BtnProps from "../components/BtnProps";
const APP01 = () => {
  const { count, countadd, countminus } = UseCount();
  const { count_odd } = UseCountOdd(count);

  return (
    <div className="container mx-auto">
      <div className="grid grid-cols-2 gap-4 ">
        <div className="col-span-2 badge badge-primary badge-soft text-center ">
          {count.toLocaleString("en-US")}
        </div>{" "}
        <div className="col-span-2 badge badge-primary badge-soft text-center ">
          {count_odd.toLocaleString("en-US")}
        </div>
        <button onClick={countadd} className="btn btn-primary btn-sm">
          <Plus className="h-4 w-4" />
        </button>
        <button onClick={countminus} className="btn btn-primary btn-sm">
          <SquareMinus className="h-4 w-4" />
        </button>
        <BtnProps onClick={countadd}>
          <Plus className="h-4 w-4" />
        </BtnProps>
      </div>
    </div>
  
  );
};

export default APP01;
