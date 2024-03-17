const withMT = require("@material-tailwind/react/utils/withMT");
import bg00 from './src/assets/png/cta1.png'

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    // screens: {
    //   '2xl': {'max': '1535px'},
    //   // => @media (max-width: 1535px) { ... }

    //   'xl': {'max': '1279px'},
    //   // => @media (max-width: 1279px) { ... }

    //   'lg': {'max': '1023px'},
    //   // => @media (max-width: 1023px) { ... }

    //   'md': {'max': '767px'},
    //   // => @media (max-width: 767px) { ... }

    //   'sm': {'max': '639px'},
    //   // => @media (max-width: 639px) { ... }
    // },
    screens: {
      'sm': '320px',
      // => @media (min-width: 576px) { ... }

      'tablet': '760px',

      'md': '960px',
      // => @media (min-width: 960px) { ... }

      'lg': '1160px',
      // => @media (min-width: 1440px) { ... }
    },
    container: {
      margin: {
        DEFAULT: '1px',
        // sm: '10px',
        lg: '2rem',
        xl: '5rem',
        '2xl': '6rem'
      },
    },
    extend: {
      fontFamily: {
        'productsans': ['Product Sans'],
      },
      shadows: {
        'red': 'rgba(255, 0, 0, 0.1)', //Red shadow (for testing puposes)
        'lightShadow': '2px 3px 10px #00000029',
        'ctashadow': '15px 3px 36px #0000000D',
      },
      boxShadow: {
        'custom-shadow': '0px 2px 15px rgba(210, 210, 210, .23)',
      },
      fontWeight: {
        thin: '100',
        hairline: '100',
        extralight: '200',
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
        extrabold: '800',
        'extra-bold': '800',
        black: '900',
      },
      colors: {
        'primaryText': '#00649E',
        'secondaryText': '#33B4FF',
        'heading': '#141324',
        'yellow': '#FCD228',
        'orange': "#fd7e14",
        'dark': '#002033',
        'text': '#585858',
        'grey': '#F9F8FD',
        'black': '#101010',
        'white': '#ffffff',
        'danger': '#dc3545',
        'darkBlue': '#19394c',
        'navyBlue': "#0a2534",
        'aPrimary': '#0d6efd',
        'grayishBlueText' : '#78828E',
        bgGradient: 'linear-gradient(270deg, var(secondary) 0%, var(primary) 100%) 0% 0%',
        // blockchain cards
        'cardPrimary':'#022d47'
      },
      backgroundColor: {
        'primaryBg': '#00649E',
        'secondaryBg': '#33B4FF',
        'whiteBg': '#ffffff',
        'formBg': '#F9FAFB',
        'blueGreyBg': "#f2f9ff",
        'greyLightBg': "#e8e8e8",
        'greyMediumBg': '#f4f6f8',
        'greyMudBg': "#f3f1f1",
        'navyBlueBg': "#0a2534",
        'blackBg': "#101010",
        'darkBg': '#002033',
        'orangeBg': "#fd7e14",
        'darkBlueShadeBg' :'#01142b'
      },
      backgroundImage: {
        'dashboard': "url('../src/assets/Images/background-image.jpg')",
        'caterSecondImage': "url('../src/assets/Images/CTACard2.jpg')",
        'caterFirstImage': "url('../src/assets/Images/CTACard1.png')",
        'engagementModalBgImage': "url('../src/assets/Images/popup-background.jpg')",
        'iotDevelopmentFooter': "url('../src/assets/Images/iot-application-dev01.jpg')",
        'iotDevelopmentSmartHome': "url('../src/assets/Images/iot-application-dev02.jpg')",
        'iotDevelopmentSmartHome2': "url('../src/assets/Images/iot-application-dev05.png')",
        'iotDevelopmentSmartHomeDashboard': "url('../src/assets/Images/iot-application-dev11.png')",
        'iotDevelopmentSmartHomeConnectDevices': "url('../src/assets/Images/iot-application-dev15.png')",
        'iotDevelopmentSmartHomeControlEquipment': "url('../src/assets/Images/iot-application-dev19.png')",
        'iotDevelopmentSmartHomeDesignedBy': "url('../src/assets/Images/iot-application-dev23.png')",
        'iotDevelopmentSmartHomeDesignedByOverlapDotes': "url('../src/assets/Images/iot-application-dev15.png')",
        'MakeMoneyFromAppBgImage': "url('../src/assets/Images/egd_lst-scaled.webp')",
        'AVRDevservicesBgImage': "url('../src/assets/Images/Ar-vr-Footer01.png')",
        'mobilethinkcard': "url(../src/assets/png/cta1.png)",
        'AVRtechPartner' : 'url(../src/assets/Images/Ar-vr-Footer16.webp)',
        'AVRcardIotIntegrated': 'url(../src/assets/Images/Ar-vr-Footer18.webp)',
        'AVRcardIndustry': 'url(../src/assets/Images/Ar-vr-Footer19.webp)',
        'AVRcardHighest': 'url(../src/assets/Images/Ar-vr-Footer20.webp)',
        'AVRcardLargest': 'url(../src/assets/Images/Ar-vr-Footer21.webp)',
        'AVRcard3dGraphics': 'url(../src/assets/Images/Ar-vr-Footer17.webp)',
        'AVRFooterCustomerEngagement': 'url(../src/assets/Images/Ar-vr-Footer22.webp)',
        'AVRswiperImage1': 'url(../src/assets/Images/Ar-vr-Footer10.webp)',
        'DedicatedTeamNavbarBg': 'url(../src/assets/Images/TeamPlayer.jpg)',
        'ThinkingMobileAppCardBg' : 'url(../src/assets/png/cta1.png)',

        'purpleGradient': 'linear-gradient(122deg, #bb3bdb 0%, #4217f2 100%)',
        "gradiBg": "linear-gradient(to left, #33B4FF 0%, #00649E 100%)",
        'hovgra': 'linear-gradient(266deg, #B4D5FF 0%, #FFE7C7 32%, #FFC7DC 69%, #B4D5FF 100%)',
        "gradientWithPurpleBlue": 'linear-gradient(100deg, #bb3bdb 0%, #4217f2 100%)',
        'gradiBgtopdown': 'linear-gradient(to top, #33B4FF 0%, #00649E 100%)',
      },
    },
  },
  plugins: [],
}

