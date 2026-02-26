import { useEffect, useRef } from "react";

function UsePrevious(value) {
  let prevRef = useRef();

  useEffect(() => {
    prevRef.current = value;
  }, [value]);

  return prevRef.current;
}

export default UsePrevious;
