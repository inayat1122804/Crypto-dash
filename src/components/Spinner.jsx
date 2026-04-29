import React from "react";
import { BarLoader } from "react-spinners";

const override = {
  display: "block",
  margin: "0 auto",
};

const Spinner = ({ color = "blue", size = "150" }) => {
  return;
  <div>
    <BarLoader
      color={color}
      size={size}
      cassOverride={override}
      aria-label="Loading..."
    />
  </div>;
};

export default Spinner;
