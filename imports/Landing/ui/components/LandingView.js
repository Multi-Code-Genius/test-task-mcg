import Flex from "@/lib/atoms/Flex";
import React from "react";
import styled, { css } from "styled-components";
import BigStar from "../assets/BigStar";
import Button from "@/imports/core/ui/atoms/Button";
import { useRouter } from "next/navigation";

const data = [
  { count: "200+", text: "International Brands" },
  { count: "2000+", text: "High-Quality Products" },
  { count: "30,000+", text: "Happy Customers" },
];

const LandingView = () => {
  const router = useRouter();

  return (
    <Container fullWidth justifyContent="center" alignItems="center">
      <Wrapper justifyContent="center" direction="column">
        <TopWrapper direction="column">
          <MainTitle>
            FIND CLOTHES THAT MATCHES YOUR STYLE
            <SvgWrap>
              <BigStar />
            </SvgWrap>
            <SvgWrap bottom>
              <BigStar />
            </SvgWrap>
          </MainTitle>
          <SubTitle>
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </SubTitle>
          <ButtonWrap>Shop Now</ButtonWrap>
        </TopWrapper>
        <CountWrapper>
          {data.map((item, index) => (
            <Information
              key={index}
              direction="column"
              noborder={index === 0}
              responsiveBorder={index === 2}
            >
              <Count>{item.count}</Count>
              <Text>{item.text}</Text>
            </Information>
          ))}
        </CountWrapper>
      </Wrapper>
    </Container>
  );
};

export default LandingView;

const Information = styled(Flex)`
  border-left: 1px solid rgba(0, 0, 0, 0.1);
  padding-left: 16px;

  ${({ noborder }) =>
    noborder &&
    css`
      border: none;
    `}

  @media (max-width:768px) {
    ${({ responsiveBorder }) =>
      responsiveBorder &&
      css`
        border: none;
      `}
  }
`;

const CountWrapper = styled.div`
  display: flex;
  gap: 16px;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    width: 100%;
    justify-content: center;
  }
`;

const Text = styled.div`
  color: rgba(0, 0, 0, 0.6);
  font-family: "Satoshi";
  font-size: 16px;
  font-weight: 400;
  line-height: 22px;

  @media (max-width: 990px) {
    font-size: 12px;
  }
`;

const Count = styled.div`
  color: #000;
  font-family: "Satoshi";
  font-size: 40px;
  font-weight: 700;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const ButtonWrap = styled(Button)`
  padding: 16px 54px;
  color: #fff;
  font-family: "Satoshi";
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;

  @media (max-width: 475px) {
    width: 100%;
    text-align: center;
  }
`;

const SvgWrap = styled.div`
  position: absolute;
  top: -35px;
  right: -100px;

  svg {
    width: 104px;
    height: 104px;
  }

  ${({ bottom }) =>
    bottom &&
    css`
      top: unset;
      right: unset;
      bottom: -75px;
      left: -90px;

      svg {
        width: 56px;
        height: 56px;
      }
    `}

  @media (max-width:990px) {
    display: none;
  }
`;

const SubTitle = styled.div`
  color: rgba(0, 0, 0, 0.6);
  font-family: "Satoshi";
  font-size: 16px;
  text-align: center;
  font-weight: 400;
  line-height: 22px;
  max-width: 545px;

  @media (max-width: 475px) {
    text-align: left;
  }
`;

const TopWrapper = styled(Flex)`
  gap: 32px;

  @media (max-width: 768px) {
    align-items: center;
    gap: 22px;
  }

  @media (max-width: 475px) {
    align-items: flex-start;
  }
`;

const MainTitle = styled.div`
  color: #000;
  font-family: "IntegralCF";
  font-size: 64px;
  font-weight: 700;
  line-height: 64px;
  position: relative;
  max-width: 577px;

  @media (max-width: 768px) {
    color: #000;
    font-size: 36px;
    line-height: 34px;
    text-align: center;
  }

  @media (max-width: 475px) {
    text-align: left;
  }
`;

const Wrapper = styled(Flex)`
  max-width: 1240px;
  padding: 103px 0;
  gap: 48px;

  @media (max-width: 768px) {
    padding: 40px 0;
    width: 90%;
    gap: 20px;
  }
`;
const Container = styled(Flex)`
  margin-top: 78px;
  background-color: #f2f0f1;
`;
