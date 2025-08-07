import Flex from "@/lib/atoms/Flex";
import React from "react";
import styled, { keyframes, css } from "styled-components";
import { AmountTitle, CardTitle, StarCounting } from "./CardTitle";
import ReviewStar from "../assets/ReviewStar";

const ShoppingCard = ({ isAnimated, image, product }) => {
  return (
    <Card direction="column" animate={isAnimated}>
      <ImgDiv image={image} productImage={product?.image} />
      <Info direction="column">
        <CardTitle>
          {product ? product.title : "Gradient Graphic T-shirt"}
        </CardTitle>
        <StarWrap alignItems="center">
          {[...Array(4)].map((_, k) => {
            return <ReviewStar key={k} />;
          })}
          <StarCounting>
            4.5/ <span>5</span>
          </StarCounting>
        </StarWrap>
        <AmountTitle>₹ {product ? product.price : "30"}</AmountTitle>
      </Info>
    </Card>
  );
};

export default ShoppingCard;

const fadeIn = keyframes`
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
`;

const Card = styled(Flex)`
  gap: 16px;
  ${(animate) =>
    animate
      ? css`
          animation: ${fadeIn} 0.5s ease-in-out;
        `
      : "none"};
`;

const Info = styled(Flex)`
  gap: 9px;

  @media (max-width: 768px) {
    gap: 4px;
  }
`;

const StarWrap = styled(Flex)`
  gap: 6px;
`;
const ImgDiv = styled.div`
  background-image: url("/static/Images/Landing/ClothImage.png");
  width: 295px;
  height: 298px;

  ${({ image }) =>
    image &&
    css`
      background-image: url("/static/Images/Landing/ClothImage1.png");
    `}

  ${({ productImage }) =>
    productImage &&
    css`
      background: url(${productImage}) no-repeat;
      background-size: contain;
    `}
`;
