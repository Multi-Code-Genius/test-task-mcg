import React, { useRef } from "react";
import styled, { css } from "styled-components";
import Slider from "react-slick";
import Flex from "@/lib/atoms/Flex";
import LeftArrow from "@/imports/core/ui/assets/LeftArrow";
import { HeadingTitle } from "@/imports/core/ui/atoms/HeadingTitle";

const Testmonial = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToScroll: 1,
  };
  const sliderRef = useRef(null);
  const handlePrevious = () => sliderRef?.current?.slickPrev();
  const handleNext = () => sliderRef?.current?.slickNext();
  return (
    <Main
      fullWidth
      direction="column"
      alignItems="center"
      justifyContent="center"
    >
      <Header>
        <HeadingTitle>OUR HAPPY CUSTOMERS</HeadingTitle>
      </Header>
      <FeedbackWrap fullWidth alignItems="center" justifyContent="center">
        <Wrapper>
          <SliderControlWrapper
            alignItems="center"
            justifyContent="center"
            onClick={handlePrevious}
          >
            <LeftArrow />
          </SliderControlWrapper>
          <SliderControlWrapper
            isRight
            alignItems="center"
            justifyContent="center"
            onClick={handleNext}
          >
            <LeftArrow />
          </SliderControlWrapper>
          <Slider {...settings} ref={sliderRef}>
            {[...Array(5)].map((k, i) => (
              <Content
                fullWidth
                alignItems="center"
                justifyContent="center"
                direction="column"
                key={i}
              >
                <Feedback>
                  Our experience with your service has been exceptional. The
                  platform provided us with a seamless hiring process, from
                  posting job openings to finding the perfect candidate. The
                  user-friendly interface made it easy for our team to
                  collaborate, review applications, and schedule interviews.
                  Thanks to your service, we were able to hire a highly
                  qualified candidate within a short timeframe. It has become an
                  invaluable tool for our recruitment efforts
                </Feedback>
                <UserDetail direction="column">
                  <UserName>John Smith</UserName>
                  <UserPosition>Senior HR Manager at Zendesk</UserPosition>
                </UserDetail>
              </Content>
            ))}
          </Slider>
        </Wrapper>
      </FeedbackWrap>
    </Main>
  );
};

export default Testmonial;

const SliderControlWrapper = styled(Flex)`
  position: absolute;
  width: 32px;
  height: 32px;
  background-color: var(--b400-default);
  border-radius: 50%;
  z-index: 999;
  top: 40%;
  left: -12px;
  cursor: pointer;
  svg > g {
    opacity: 1;
  }
  svg > g > path {
    fill: white;
  }
  ${({ isRight }) =>
    isRight &&
    css`
      right: -12px;
      left: unset;
      transform: rotate(180deg);
    `}
`;

const UserPosition = styled.p`
  margin: 0;
  font-family: "Satoshi";
  font-weight: 400;
  font-size: 14px;
  line-height: 22px;
  color: var(--gs500);
`;

const UserDetail = styled(Flex)`
  gap: 4px;
`;

const UserName = styled.div`
  margin: 0;
  width: 100%;
  text-align: center;
  font-family: "Satoshi";
  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
  color: var(--gs900);
`;

const Feedback = styled.div`
  font-family: "Satoshi";
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  color: var(--gs900);
  text-align: center;
`;

const Content = styled(Flex)`
  display: flex !important;
  width: 100%;
  border-radius: 83.5px 0px;
  min-height: auto;
  gap: 12px;
  padding: 24px;
`;

const Wrapper = styled.div`
  max-width: 800px;
  position: relative;
  background: #f0eeed;
  border-radius: 83.5px 0px;
  width: 90%;
`;

const FeedbackWrap = styled(Flex)`
  position: relative;
  overflow: hidden;
`;

const Header = styled(Flex)`
  gap: 8px;
  max-width: 800px;
`;

const Main = styled(Flex)`
  gap: 32px;
`;
