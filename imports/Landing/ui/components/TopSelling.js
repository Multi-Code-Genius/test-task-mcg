import { HeadingTitle } from "@/imports/core/ui/atoms/HeadingTitle";
import ShoppingCard from "@/imports/core/ui/atoms/ShoppingCard";
import Flex from "@/lib/atoms/Flex";
import React, { useState } from "react";
import styled from "styled-components";

const TopSelling = () => {
  return (
    <Flex fullWidth justifyContent="center" alignItems="center">
      <Wrapper justifyContent="center" direction="column" fullWidth>
        <HeadingTitle>top selling</HeadingTitle>
        <DetailSection>
          {[...Array(4)].map((item, j) => {
            return <ShoppingCard key={j} image="ClothImage1.png" />;
          })}
        </DetailSection>
      </Wrapper>
    </Flex>
  );
};

export default TopSelling;

const DetailSection = styled.div`
  grid-gap: 20px;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(295px, 1fr));
  place-items: center;
`;

const Wrapper = styled(Flex)`
  gap: 55px;
  max-width: 1240px;
`;
