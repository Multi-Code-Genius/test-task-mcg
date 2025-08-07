import { createGlobalStyle } from "styled-components";
const GlobalStyles = createGlobalStyle`
  :root{
    --b500-dark: #0043A6;
    --b400-default: #0050C7;
    --b300: #0866F5;
    --b200: #378EFF;
    --b100: #69AAFF;
    --b75: #C8E0FF;
    --b50: #F1F7FF;

    --g500-dark: #006F4A;
    --g400-default: #008B5D;
    --g300:#37B982;
    --g200: #5DDFA9;
    --g100: #83F8C7;
    --g75:#ADFADA;
    --g50: #E4FFF4;

    --gs900: #14141F;
    --gs800: #1E2939;
    --gs700: #2B3748;
    --gs600: #414E60;
    --gs500: #66707D;
    --gs400: #9AA1AD;
    --gs300: #CCD0D6;
    --gs200: #E1E3E8;
    --gs100: #ECECED;
    --gs50: #F8FAFB;
    --white: #FFFFFF;

    --teal: #00B8D9;
    --light-teal: #E6FCFF;
    --red:#F25773;
    --light-red: #FFF1F4;
    --orange: #FF9900;
    --light-orange: #FFF7E9;
    --purple: #855AEA;
    --light-purple: #F7F2FF;
    --steel: #A1B6E3;
    
 

html,
body {
  font-family: -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Oxygen,
    Ubuntu, Cantarell, Fira Sans, Droid Sans, Helvetica Neue, sans-serif;
    background: var(--white);
    margin:0;
  }

a {
  color: inherit;
  text-decoration: none;
}

* {
    box-sizing: border-box;

}

}
`;

export default GlobalStyles;
