import React from "react";
import LandingView from "../components/LandingView";
import NewArival from "../components/NewArival";
import TopSelling from "../components/TopSelling";
import Reviews from "../components/Reviews";

const Landing = () => {
  return (
    <>
      <LandingView />
      <NewArival />
      <TopSelling />
      <Reviews />
    </>
  );
};

export default Landing;
