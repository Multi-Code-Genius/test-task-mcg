import { HeadingTitle } from "@/imports/core/ui/atoms/HeadingTitle";
import ShoppingCard from "@/imports/core/ui/atoms/ShoppingCard";
import Flex from "@/lib/atoms/Flex";
import React, { useState } from "react";
import styled from "styled-components";

const NewArival = () => {
  const [count, setCount] = useState(4);
  const [isAnimated, setIsAnimated] = useState(false);

  const handleClick = () => {
    setIsAnimated(true);
    setCount(8);
  };

  return (
    <Flex fullWidth justifyContent="center" alignItems="center">
      <Wrapper justifyContent="center" direction="column" fullWidth>
        <HeadingTitle>NEW ARRIVALS</HeadingTitle>
        <DetailSection>
          {[...Array(count)].map((item, j) => {
            return <ShoppingCard isAnimated={isAnimated} key={j} />;
          })}
        </DetailSection>
        {!isAnimated && (
          <Flex alignItems="center" justifyContent="center" fullWidth>
            <Btn onClick={handleClick}>View All</Btn>
          </Flex>
        )}
      </Wrapper>
    </Flex>
  );
};

export default NewArival;

const Btn = styled.div`
  text-align: center;
  border-radius: 62px;
  border: 1px solid rgba(0, 0, 0, 0.1);
  padding: 16px 54px;
  cursor: pointer;
`;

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
