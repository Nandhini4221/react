  import { useState } from "react";

  export default function Useclick() {

    let [on, setOn] = useState(false);

    let plus = () => {
      setOn(true);
    };

    let minus = () => {
      setOn(false);
    };

    return { on, plus, minus };

  }

  
