"use client";

import Flex from "@/lib/atoms/Flex";
import React from "react";
import styled from "styled-components";
import EmailSvg from "../assets/EmailSvg";
import InstagramIcon from "../assets/InstagramIcon";
import FacebookIcon from "../assets/FacebookIcon";
import Link from "next/link";

const terms = [
  {
    terms: "Privacy statement",
    termsSrc: "#",
  },
  {
    terms: "Terms & Conditions",
    termsSrc: "#",
  },
  {
    terms: "Cookie Policy",
    termsSrc: "#",
  },
];

const Footer = () => {
  return (
    <Container fullWidth justifyContent="center">
      <Wrapper alignItems="center" justifyContent="center" direction="column">
        <UpperSection
          fullWidth
          alignItems="center"
          justifyContent="space-between"
        >
          <TextWrap>STAY UPTO DATE ABOUT OUR LATEST OFFERS</TextWrap>
          <InformationWrap direction="column">
            <InputSection alignItems="center">
              <EmailSvg />
              <Input placeholder="Enter your email address" />
            </InputSection>
            <ButtonSection
              alignItems="center"
              justifyContent="center"
              fullWidth
            >
              Send Us For Notification
            </ButtonSection>
          </InformationWrap>
        </UpperSection>
      </Wrapper>
      <FooterDetailsSection justifyContent="space-around" alignItems="center">
        <AboutWrap direction="column">
          <Title>SHOP.CO</Title>
          <SubTitle>
            We have clothes that suits your style and which you’re proud to
            wear. From women to men.
          </SubTitle>
          <IconWrap>
            <FacebookIcon />
            <InstagramIcon />
          </IconWrap>
        </AboutWrap>
        <LinkWrap direction="column">
          <p>Help</p>
          {terms.map((t) => (
            <Link href={t.termsSrc} key={t.terms}>
              {t.terms}
            </Link>
          ))}
        </LinkWrap>
      </FooterDetailsSection>
    </Container>
  );
};

export default Footer;

const LinkWrap = styled(Flex)`
  gap: 10px;
  font-family: "Satoshi";

  p {
    color: #000;
    font-family: "Satoshi";
    font-size: 16px;
    font-weight: 500;
    line-height: 18px;
    letter-spacing: 3px;
    text-transform: uppercase;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Title = styled.div`
  color: #000;
  font-family: "IntegralCF";
  font-size: 33.455px;
  font-weight: 700;
  line-height: normal;
`;

const AboutWrap = styled(Flex)`
  gap: 25px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const SubTitle = styled(Flex)`
  color: rgba(0, 0, 0, 0.6);
  font-family: "Satoshi";
  font-size: 14px;
  font-weight: 400;
  line-height: 22px;
  max-width: 250px;
`;

const IconWrap = styled(Flex)`
  margin-top: 10px;
  gap: 10px;

  svg {
    cursor: pointer;
  }
`;

const FooterDetailsSection = styled(Flex)`
  margin-top: 140px;
  max-width: 1240px;
  width: 90%;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 25px;
  }

  @media (max-width: 835px) {
    margin-top: 190px;
  }

  @media (max-width: 385px) {
    margin-top: 210px;
  }
`;

const ButtonSection = styled(Flex)`
  padding: 12px 16px;
  border-radius: 62px;
  background: #fff;
  text-align: center;
  color: #000;
  font-family: "Satoshi";
  font-size: 16px;
  font-weight: 500;
  line-height: normal;
  cursor: pointer;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const Input = styled.input`
  border: none;
  color: rgba(0, 0, 0, 0.4);
  font-family: "Satoshi";
  font-size: 16px;
  font-weight: 400;
  line-height: normal;

  &:focus {
    outline: none;
  }

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const InformationWrap = styled(Flex)`
  gap: 14px;

  @media (max-width: 768px) {
    gap: 12px;
    width: 100%;
  }
`;

const InputSection = styled(Flex)`
  gap: 12px;
  border-radius: 62px;
  background: #fff;
  padding: 12px 16px;

  @media (max-width: 768px) {
    width: 100%;
  }
`;

const TextWrap = styled(Flex)`
  color: #fff;
  font-family: "IntegralCF";
  font-size: 40px;
  font-weight: 700;
  line-height: 45px;
  max-width: 550px;

  @media (max-width: 768px) {
    font-size: 32px;
    line-height: 35px;
    padding: 0;
  }
`;
const Container = styled(Flex)`
  background: #f0f0f0;
  margin-top: 170px;
  position: relative;
  padding-bottom: 50px;

  @media (max-width: 768px) {
    margin-top: 185px;
  }
`;

const Wrapper = styled(Flex)`
  max-width: 1240px;
  position: absolute;
  top: -90px;
  width: 90%;

  @media (max-width: 768px) {
    top: -135px;
  }
`;

const UpperSection = styled(Flex)`
  border-radius: 20px;
  background: #000;
  padding: 36px 54px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 32px;
    padding: 32px 24px;
  }
`;
