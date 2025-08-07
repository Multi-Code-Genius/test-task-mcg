import OneLineCss from "@/lib/atoms/Onelinecss";
import styled, { css } from "styled-components";

export const CardTitle = styled.div`
  color: #000;
  font-family: "Satoshi";
  font-size: 20px;
  font-weight: 700;

  ${OneLineCss}

  @media (max-width: 990px) {
    font-size: 16px;
  }
`;

export const AmountTitle = styled.div`
  color: #000;
  font-family: "Satoshi";
  font-size: 24px;
  font-weight: 700;

  ${({ cancel }) =>
    cancel &&
    css`
      color: rgba(0, 0, 0, 0.4);
    `}

  @media (max-width: 990px) {
    font-size: 20px;
  }
`;

export const StarCounting = styled.div`
  color: #000;
  font-family: "Satoshi";
  font-size: 14px;
  font-weight: 400;

  span {
    color: rgba(0, 0, 0, 0.6);
  }

  @media (max-width: 990px) {
    font-size: 12px;
  }
`;
