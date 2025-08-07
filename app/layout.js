// app/layout.js

import ProviderLayout from "@/lib/ProviderLayout";
import StyledComponentsRegistry from "@/lib/StyledComponentsRegistry";
import Head from "next/head";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import NavBar from "@/imports/core/ui/atoms/NavBar";
import Footer from "@/imports/core/ui/atoms/Footer";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <Head>
        <title>Ecommerce</title>
        <link
          rel="preload"
          href="./fonts/integralcf-regular.woff2"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/integralcf-medium.woff2"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/integralcf-semibold.woff2"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/integralcf-bold.woff2"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/integralcf-extrabold.woff2"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/integralcf-heavy.woff2"
          as="font"
          crossOrigin=""
        />

        <link
          rel="preload"
          href="./fonts/Satoshi-Light.woff"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/Satoshi-Regular.woff"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/Satoshi-Medium.woff"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/Satoshi-Bold.woff"
          as="font"
          crossOrigin=""
        />
        <link
          rel="preload"
          href="./fonts/Satoshi-Black.woff"
          as="font"
          crossOrigin=""
        />
      </Head>
      <body suppressHydrationWarning={true}>
        <StyledComponentsRegistry>
          <ProviderLayout>
            <NavBar />
            {children}
            <Footer />
          </ProviderLayout>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
