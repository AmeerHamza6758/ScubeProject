import React, { useState } from 'react'
import SearchIcon from '@mui/icons-material/Search';
import Playstore from '../assets/png/portflio/playstore.svg'
// importing all background images
import Agriculture1 from '../assets/png/portflio/bg/Agricure-bg1.png'
import Agriculture2 from '../assets/png/portflio/bg/Agrinamshi-bg2.png'
import Agriculture3 from '../assets/png/portflio/bg/Agrivillalife-bg3.png'
import Astrology1 from '../assets/png/portflio/bg/Astrology1.png'
import Astrology2 from '../assets/png/portflio/bg/Astrology2.png'
import Astrology3 from '../assets/png/portflio/bg/Astrology3.png'
import Beauty1 from 'assets/png/portflio/bg/Beauty1.png'
import Beauty2 from 'assets/png/portflio/bg/Beauty2.png'
// country Logos
import IndiaLogo from '../assets/png/portflio/india.png'
import SaudiArabia from '../assets/png/portflio/saudi-arabia.png'
import Kuwait from '../assets/png/portflio/kuwtflag_icon-1.png'
import Canada from '../assets/png/portflio/canada_flg.png'
import Australia from '../assets/png/portflio/australia_flag.png'
import USA from '../assets/png/portflio/USA.png'
// importing mobile images
import Agri1 from '../assets/png/portflio/Agri-vivasayam.png'
import Agri2 from '../assets/png/portflio/Agri2crop_manager.png'
import Agri3 from '../assets/png/portflio/agriculture3.png'
import Astro1 from '../assets/png/portflio/hivibe-desk.png'
import Astro2 from '../assets/png/portflio/sunmoon_img.png'
import Astro3 from '../assets/png/portflio/Astro3.png'
// tttile logo
// for Astrology title logo
import SpiritualDatingApp from '../assets/png/portflio/hivibelogo.png'
import AstrologyLogo from '../assets/png/portflio/sunmoon_logo.png'
import VedicAstrolog from '../assets/png/portflio/vediclogo.png'
export default function Portfolio() {
    // Define your cards for each category
    const cardsData = {
        All: [
            { id: 1,titleImg:"", title: 'Vivasayam', content: `Nithra Tamil 'Vivasayam' App: Your guide to natural farming practices. UZHAVAN Farmer’s app provides A-Z guidance for cost-effective cultivation and increased profits.`, image: Agriculture1, downloads: "500k+", region: "India", platform: "Android", mobileImg: Agri1, titleColor: "#669a01",countrylogo: IndiaLogo },
            { id: 2,titleImg:"", title: 'My Crop Manager', content: 'Streamline farming with precision. Effortless field management, financial insights, and offline access. Elevate your crop yields and empower your farm operations.', image: Agriculture2, downloads: "500k+", region: "Saudi Arabia", platform: "Android", mobileImg: Agri2,titleColor:"#2c7c3d" ,countrylogo: SaudiArabia },
            { id: 3,titleImg:"", title: 'Digital Agriculture', content: 'Empower your farming business with Digital Agriculture from tracking expenditures to calculating profits, and managing your inventory effortlessly.', image: Agriculture3, downloads: "1.5k+", region: "Kuwait", platform: "Android", mobileImg: Agri3,titleColor:"#2c7c3d" ,countrylogo: Kuwait },
            // Astrology App
            { id: 4,titleImg:SpiritualDatingApp, title: '- Spiritual Dating App', content: `This app gives a virtual hive of healing and a space to connect with other like-minded individuals who have gone through the same emotional and energetic healing work.`, image: Astrology1, downloads: "500k+", region: "Canada", platform: "iOS,Android", mobileImg: Astro1, titleColor: "#669a01",countrylogo: Canada },
            { id: 5,titleImg:AstrologyLogo, title: 'Astrology App', content: 'Sun & Moon Tracker is a 3D Virtualization app to find Sun & Moon position at any time! It shows Sun & Moon set rise time and also the manunal calibration compass when auto calibration not work well.', image: Astrology2, downloads: "500k+", region: "Kuwait", platform: "Android", mobileImg: Astro2,titleColor:"#2c7c3d" ,countrylogo: Kuwait },
            { id: 6,titleImg:VedicAstrolog,  title: '- Vedic Astrology & Kundli', content: 'Tvam is based on Ancient Hindu Astrology Book - Brihat Parashara Hora Shastra. Tvam Astrology App offers Life Prediction, Yoga’s, Dosha, Lucky Gemstones, Rudraksha, Auspicious Havan/Mantra, Annual Horoscope, Pitra Dosh analysis & much more.', image: Astrology3, downloads: "10K+", region: "Kuwait", platform: "iOS,Android", mobileImg: Astro3,titleColor:"#cf2e2e" ,countrylogo: Kuwait },
            // Beauty App
            { id: 5,titleImg:"", title: '- Beauty Service', content: 'This app lets users get the best stylist, hairstyle, massage, and other beauty services based on their location. To start using the service, users need to create a profile.', image: Beauty1, downloads: "5K", region: " Australia", platform: "iOS,Android", mobileImg: Astro2,titleColor:"#2c7c3d" ,countrylogo: Australia },
            { id: 6,titleImg:"",  title: '- On Demand Tattoo App', content: 'A US-based on demand tattoo and piercing service that allows its users to book for their appointment without visiting the store.', image: Beauty2, downloads: "10K+", region: "USA", platform: "iOS,Android", mobileImg: Astro3,titleColor:"#cf2e2e" ,countrylogo: USA },
        ],
        // Agriculture: [
        //     { id: 11, title: 'Vivasayam', content: `Nithra Tamil 'Vivasayam' App: Your guide to natural farming practices. UZHAVAN Farmer’s app provides A-Z guidance for cost-effective cultivation and increased profits.`, image: Agriculture1, downloads: "500k+", region: "India", platform: "Android", mobileImg: Agri1,titleColor:"#669a01" ,countrylogo: IndiaLogo },
        //     { id: 12, title: 'My Crop Manager', content: 'Streamline farming with precision. Effortless field management, financial insights, and offline access. Elevate your crop yields and empower your farm operations.', image: Agriculture2, downloads: "500k+", region: "India", platform: "Android", mobileImg: Agri2, titleColor:"#2c7c3d" ,countrylogo: SaudiArabia },
        //     { id: 13, title: 'Digital Agriculture', content: 'Empower your farming business with Digital Agriculture from tracking expenditures to calculating profits, and managing your inventory effortlessly.', image: Agriculture3, downloads: "500k+", region: "India", platform: "Android", mobileImg: Agri3,titleColor:"#2c7c3d" ,countrylogo: Kuwait },
          
        // ],
        // Astrology: [
        //     { id: 6, title: 'Astrology Card 1', content: 'Content for Astrology Card 1' },
        //     { id: 7, title: 'Astrology Card 2', content: 'Content for Astrology Card 2' },
          
        // ],
        // Beauty: [
        //     { id: 8, title: 'Beauty Card 1', content: 'Content for Beauty Card 1' },
        //     { id: 9, title: 'Beauty Card 2', content: 'Content for Beauty Card 2' },
        // ],
        // 'Car Rental': [
        //     { id: 10, title: 'Car Rental Card 1', content: 'Content for Car Rental Card 1' },
        //     { id: 11, title: 'Car Rental Card 2', content: 'Content for Car Rental Card 2' },
        // ],
        // 'Car Wash': [
        //     { id: 12, title: 'Car Wash Card 1', content: 'Content for Car Wash Card 1' },
        //     { id: 13, title: 'Car Wash Card 2', content: 'Content for Car Wash Card 2' },
        // ],
        // Cryptocurrency: [
        //     { id: 14, title: 'Cryptocurrency Card 1', content: 'Content for Cryptocurrency Card 1' },
        //     { id: 15, title: 'Cryptocurrency Card 2', content: 'Content for Cryptocurrency Card 2' },
        // ],
        // Dating: [
        //     { id: 16, title: 'Dating Card 1', content: 'Content for Dating Card 1' },
        //     { id: 17, title: 'Dating Card 2', content: 'Content for Dating Card 2' },
        // ],
    };

    // State to track the selected category
    const [selectedCategory, setSelectedCategory] = useState('All');

    // Function to handle category click
    const handleCategoryClick = (clickedCategory) => {
        setSelectedCategory(clickedCategory);
    };

    // Function to filter cards based on the selected category
    const getFilteredCards = () => {
        return cardsData[selectedCategory] || [];
    };

    // List of categories
    const categories = [
        'All',
        'Agriculture App',
        'Astrology App',
        'Beauty App',
        'Car Rental App',
        'Car Wash App',
        'Cryptocurrency App',
        'Dating App',
    ];
    return (
        <>
            <section className='py-24 pb-24 z-[1]'>
                <div className='text-center'>
                    <div className='flex flex-row justify-center font-black text-[46px] leading-5'>
                        <h1 className='text-[var(--navbg-contact-color)]'>Transform</h1>
                        <h1 className='pl-3 mb-2.5'>The World With Your Idea.</h1>
                    </div>
                    <div>
                        <p className=' text-[20px] leading-6'>From dream to reality, here are some apps we are proud to be part of.</p>
                    </div>
                </div>
                <div className='container flex flex-row justify-between mt-20 w-full'>
                    <div className='flex flex-column gap-4 w-[20%]'>
                        <div>
                            <input type="text" className='border-2 w-[160px] absolute' />
                            <button>
                                <SearchIcon className='relative -right-[134px] bg-[#00649E] text-white rounded p-1' />
                            </button>
                        </div>
                        <div className='bg-[#E8F5FF] rounded-4 w-[100%]'>
                            <ul className='p-4 flex flex-column gap-4'>
                                {categories.map((category) => (
                                    <li key={category}>
                                        <p className='cursor-pointer' onClick={() => handleCategoryClick(category)}>
                                            {category}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                    {/* Display filtered cards based on the selected category */}
                    <div className='ms-12 pt-2 w-[80%]'>
                        <h3 className='pb-6 font-semibold text-4xl'>{selectedCategory}</h3>
                        {getFilteredCards().map((card) => (
                            <div key={card.id} className='mb-12 rounded-4' style={{ backgroundImage: `url(${card.image})`, backgroundSize: 'cover', minHeight: '300px', padding: '20px' }}>
                                <div className='flex flex-row w-full'>
                                    <div className='flex flex-column gap-4 w-3/4 ps-8 pt-10'>
                                        <div className='flex flex-row items-center'>
                                        <img src={card.titleImg} alt="titleImg" className='w-[100px] h-[100px]' />
                                        <h1 style={{ color: `${card.titleColor}`, fontSize: "27px", fontWeight: "bolder",paddingLeft:"10px" }}>{card.title}</h1>
                                        </div>
                                        <p className='w-[400px]'>{card.content}</p>
                                        <div className='flex flex-row justify-between w-[80%]'>
                                            <h5>Downloads</h5>
                                            <h5>Region</h5>
                                            <h5 className='ms-4'>Platforms</h5>
                                        </div>
                                        <div className='flex flex-row justify-between w-[80%] pt-0 mt-0 font-bold'>
                                            <p>{card.downloads}</p>
                                            <span className='flex flex-row'>
                                                <img src={card.countrylogo} alt="countrylogo" className='w-[20px] ms-6' />
                                                <p className='w-[40px]'>{card.region}</p>
                                            </span>
                                            <p >{card.platform}</p>
                                        </div>
                                        <img src={Playstore} alt="Playstore" style={{ width: "40px" }} />
                                    </div>

                                    <div className='flex items-end flex-end w-1/2'>
                                        <img src={card.mobileImg} alt="card" className='w-[300px]' />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    )
}
