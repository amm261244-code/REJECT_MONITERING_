import { useEffect, useState } from "react";

const UseCount = () => {
  useEffect(() => {
    console.log("Component mounted");
    return () => {
      console.log("Component unmounted");
    };
  }, []);

  const [count, setCount] = useState(0);

  const countadd = () => {
    setCount(count + 1);
  };

  const countminus = () => {
    setCount(count - 1);
  };

  return { count, setCount, countadd, countminus };
};

export default UseCount;
