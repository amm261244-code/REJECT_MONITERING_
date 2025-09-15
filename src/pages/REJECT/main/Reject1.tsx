import Table from "../components/Table";
import AutocompleteUI from "../components/Autocomplete";
import UseManage from "../hooks/useManage";
import UseDataTable from "../hooks/UseDataTable";
const Page = () => {
  const {
    Option_factory,
    Option_product,
    Select_factory,
    Select_product,
    setSelect_product,
    setSelect_factory,
  } = UseManage();
  const { data } = UseDataTable(Select_factory, Select_product);

  return (
    <div className="container mx-auto p-4">
      <div className=" flex gap-2">
        <div className="">
          <AutocompleteUI
            option={Option_factory}
            keyname={"factory"}
            label={"Factory"}
            value={Select_factory}
            setValue={setSelect_factory}
            width={"100%"}
          />
        </div>
        <div className="">
          <AutocompleteUI
            option={Option_product}
            keyname={"product"}
            label={"Product"}
            value={Select_product}
            setValue={setSelect_product}
            width={"100%"}
          />
        </div>
      </div>
      <div className="my-2">
        <Table data={data} />
      </div>
    </div>
  );
};
export default Page;
