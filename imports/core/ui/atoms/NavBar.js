"use client";

import React, { useState } from "react";
import styled from "styled-components";
import CloseSvg from "../assets/CloseSvg";
import OpenSvg from "../assets/OpenSvg";
import Flex from "@/lib/atoms/Flex";
import Search from "../assets/Search";
import Shop from "../assets/Shop";
import Profile from "../assets/Profile";
import DropDownIcon from "../assets/DropDownIcon";

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);

  const toggleMobileNav = () => {
    setIsOpen(!isOpen);
  };

  const toggleShopDropdown = () => {
    setShopDropdownOpen(!shopDropdownOpen);
  };

  return (
    <>
      <HeaderContainer>
        <NavContainer alignItems="center">
          <NavBrand>SHOP.CO</NavBrand>
          <NavLinkDesktop>
            <ShopContainer
              onMouseEnter={toggleShopDropdown}
              onMouseLeave={toggleShopDropdown}
            >
              <NavLink>
                Shop
                <DropDownIcon />
              </NavLink>
              {shopDropdownOpen && (
                <ShopDropdown>
                  <DropdownItem>Men</DropdownItem>
                  <DropdownItem>Child</DropdownItem>
                </ShopDropdown>
              )}
            </ShopContainer>
            <NavLink>On Sale</NavLink>
            <NavLink>New Arrivals</NavLink>
            <NavLink>Brands</NavLink>
          </NavLinkDesktop>
          <SearchBar alignItems="center">
            <SvgWrap>
              <Search />
            </SvgWrap>
            <StyledFlex>
              <Input placeholder="Search for products..." />
            </StyledFlex>
          </SearchBar>
          <StyledFlexSvg>
            <Shop />
            <Profile />
          </StyledFlexSvg>
          <MobileNavToggle onClick={toggleMobileNav}>
            {isOpen ? <CloseSvg /> : <OpenSvg />}
          </MobileNavToggle>
          <MobileNavLinks isOpen={isOpen}>
            <LinkWrap>
              <NavLink>Shop</NavLink>
              <NavLink>On Sale</NavLink>
              <NavLink>New Arrivals</NavLink>
              <NavLink>Brands</NavLink>
            </LinkWrap>
          </MobileNavLinks>
        </NavContainer>
      </HeaderContainer>
    </>
  );
};

export default NavBar;

const ShopContainer = styled.div`
  position: relative;

  &:hover {
    cursor: pointer;
  }
`;

const DropdownItem = styled.div`
  padding: 8px 12px;
  color: #333;

  &:hover {
    background-color: #f0f0f0;
  }
`;

const ShopDropdown = styled.div`
  position: absolute;
  top: 100%;
  left: 0;
  background: #fff;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 10px;
  min-width: 100px;
  z-index: 999;
  display: none;

  ${ShopContainer}:hover & {
    display: flex;
    flex-direction: column;
  }
`;

const StyledFlexSvg = styled(Flex)`
  gap: 14px;
  margin-left: auto;
`;

const StyledFlex = styled(Flex)`
  max-width: 90%;
`;

const Input = styled.input`
  color: rgba(0, 0, 0, 0.9);
  font-family: "Satoshi";
  font-size: 16px;
  font-weight: 400;
  border: none;
  background: transparent;
  width: 100%;
  &:focus {
    outline: none;
  }
`;

const SvgWrap = styled(Flex)`
  width: 24px;
  height: 24px;
  cursor: pointer;
`;

const SearchBar = styled(Flex)`
  border-radius: 62px;
  background: #f0f0f0;
  padding: 12px 16px;
  gap: 12px;

  @media (max-width: 990px) {
    display: none;
  }
`;

const HeaderContainer = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  display: flex;
  z-index: 999999999999;
  justify-content: center;
  padding: 24px 10px;
  background: #fff;
`;

const NavContainer = styled.nav`
  display: flex;
  align-items: center;
  width: 100%;
  max-width: 1240px;
  gap: 40px;

  @media (max-width: 990px) {
    justify-content: space-between;
  }
`;

const NavBrand = styled.div`
  color: #000;
  font-family: "IntegralCF";
  font-size: 32px;
  cursor: pointer;
  font-weight: 700;
  line-height: normal;

  @media (max-width: 990px) {
    font-size: 25.2px;
  }
`;

const NavLinkDesktop = styled.ul`
  list-style: none;
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;

  @media (max-width: 990px) {
    display: none;
  }

  a {
    text-decoration: none;

    &:hover {
      color: #0056b3;
    }
  }
`;

const NavLink = styled.li`
  font-size: 20px;
  cursor: pointer;
  color: #000;
  font-size: 16px;
  font-weight: 400;
  font-family: "Satoshi";
  display: flex;
  align-items: center;
  gap: 5px;
`;

const MobileNavToggle = styled.div`
  display: none;

  @media (max-width: 990px) {
    display: block;
    cursor: pointer;
    z-index: 9999 !important;
  }
`;

const MobileNavLinks = styled.ul`
  list-style: none;
  position: fixed;
  top: 0;
  right: 0;
  height: 100%;
  width: 100%;
  background: #cdcdcd;
  padding: 15px;
  transform: ${({ isOpen }) => (isOpen ? "translateX(0)" : "translateX(100%)")};
  transition: transform 0.3s ease-in-out;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin: 0;

  @media (min-width: 990px) {
    display: none;
  }
`;

const LinkWrap = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  margin-top: 100px;
  gap: 30px;
  padding: 0 20px;
`;
