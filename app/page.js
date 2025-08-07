"use client";

import Landing from "@/imports/Landing/ui/page/Landing";
import Flex from "@/lib/atoms/Flex";
import React from "react";
import styled from "styled-components";

const page = () => {
  return <Landing />;
};

export default page;

const Shiv = styled(Flex)`
  color: #dbd;
  font-size: 33px;
  font-family: "MulishBold";
  font-weight: 600;
  height: 100vh;
`;
