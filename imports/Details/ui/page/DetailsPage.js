"use client";

import ShoppingCard from "@/imports/core/ui/atoms/ShoppingCard";
import Flex from "@/lib/atoms/Flex";
import { useRouter } from "next/navigation";
import React from "react";
import { styled } from "styled-components";

const DetailsPage = ({ data }) => {
  const router = useRouter();
  console.log(data);
  const handleClick = (id) => () => {
    router.push(`/details/${id}`);
  };

  return (
    <Container fullWidth justifyContent="center">
      <Wrapper direction="column" fullWidth>
        <TopicTitle>Casual</TopicTitle>
        <DetailSection>
          {data.map((item, j) => {
            return (
              <Flex>
                <ShoppingCard
                  key={j}
                  detailsImage="ClothImage2.png"
                  product={item}
                />
              </Flex>
            );
          })}
        </DetailSection>
      </Wrapper>
    </Container>
  );
};

export default DetailsPage;

const DetailSection = styled.div`
  grid-gap: 20px;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(295px, 1fr));
  place-items: center;
`;

const TopicTitle = styled.div`
  color: #000;
  font-family: "Satoshi";
  font-size: 32px;
  font-weight: 700;
`;

const Container = styled(Flex)`
  margin-top: 96px;
`;

const Wrapper = styled(Flex)`
  gap: 15px;
  max-width: 1240px;
`;
