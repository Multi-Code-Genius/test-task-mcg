"use client";

import React, { Fragment } from "react";
import "../styles/font.css";
import GlobalStyles from "@/styles/GlobalStyles";

const ProviderLayout = ({ children }) => {
  return (
    <Fragment>
      <GlobalStyles />
      {children}
    </Fragment>
  );
};

export default ProviderLayout;
