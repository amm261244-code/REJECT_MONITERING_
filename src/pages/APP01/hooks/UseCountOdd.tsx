import { useEffect, useState } from "react";

const UseCountOdd = (count: any) => {
  const [count_odd, setCount_odd] = useState(0);

  useEffect(() => {
    if (count % 2 !== 0) {
      setCount_odd(count + count_odd);
    }
  }, [count]);

  return { count_odd, setCount_odd };
};

export default UseCountOdd;
