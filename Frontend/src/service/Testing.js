import React, { useState } from 'react'
import EastOutlinedIcon from '@mui/icons-material/EastOutlined';
import Blockchain from '../assets/png/blockchain development/blkchn_cta1.jpg'
import BlockchainServiceCards from 'component/blockchainServiceCards';
import BlockchainNetworkSupport from 'component/blockchainNetworkSupport';
// Import Swiper styles
import 'swiper/css';
import 'component/carousel/Imagecarasol.css';

// import required modules
import { Autoplay, Navigation } from 'swiper/modules';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
// Diversified Software Development Catering Every Industry section
import Food from 'assets/png/blockchain development/food.jpg'
import RealEstate from 'assets/png/blockchain development/Real-Estate.jpg'
import SocialNetwork from 'assets/png/blockchain development/Social-Network.jpg'
import Ecommerce from 'assets/png/blockchain development/E-Commerce.jpg'
import Ondemand from 'assets/png/blockchain development/On-Demand.jpg'
import Education from 'assets/png/blockchain development/education.jpg'
import Enterprises from 'assets/png/blockchain development/Enterprises.jpg'
import EventsandTickets from 'assets/png/blockchain development/Events-Tickets.jpg'
import Sports from 'assets/png/blockchain development/Sports.jpg'
import Transport from 'assets/png/blockchain development/transport.jpg'
import Health from 'assets/png/blockchain development/health.jpg'
import BlockchainCTA1 from 'assets/png/blockchain development/blkchn_cta2.png'
import EastSharpIcon from '@mui/icons-material/EastSharp';
// import EngagementModel from 'Pages/EngagementModel';
import Blockchain2 from 'assets/png/blockchain development/blkchn_cta3.png'
import ChooseUsCards from 'component/ChooseUsCards';
import ContactForm from 'component/ContactForm';
import RecentAchivements from 'component/RecentAchivements';
import {
    Accordion,
    AccordionHeader,
    AccordionBody,
} from "@material-tailwind/react";
function Icon({ id, open }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={3}
            stroke="white"
            className={`${id === open ? "rotate-180" : ""} md:h-10 md:w-10 p-2 sm:h-7 sm:w-7 rounded-full transition-transform bg-gradiBg `}>
            <path strokeLinecap="round " strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
        </svg>
    );
}

export default function BlockChainDevelopmentService() {
    const handleClick = () => {
        // Add your button click logic here
        console.log('Button clicked!');
    };
    const [open, setOpen] = useState(0);
    const handleOpen = (value) => setOpen(open === value ? 0 : value);

    return (
        <>
            <section>
                <div className='flex flex-row justify-between'>
                    <div className='w-[60%] pt-32 pl-16'>
                        <h1 className='text-[46px] font-black'>
                            <span className='text-primaryText'>
                                Decentralized Ecosystem
                            </span>
                            <span>with Secured Blockchain App Development services
                            </span>
                        </h1>
                        <p className='text-xl font-normal pt-2 w-[80%]'>
                            Reap the Potential of the Incredible Blockchain Era with
                            Transformative Tech-Driven Solutions & Evolve Your Enterprise For a
                            Better Future
                        </p>
                        <div className='pt-10'>
                            <button className='btn bg-gradiBg' onClick={handleClick}> Get a Quote <span><EastOutlinedIcon /></span></button>
                        </div>
                    </div>
                    <div className="hero-right aos-init aos-animate" data-aos="zoom-in" data-aos-delay="500">
                        <lottie-player src="https://lottie.host/13b774ad-c8b1-441c-a715-802218deb749/w72SgUjOuS.json" background="transparent" speed="1" loop autoplay></lottie-player>
                    </div>
                </div>
            </section>
            <section className='conatiner'>
                <div className=''>
                    <div className='border-white text-white mt-6 mx-14 rounded-3xl relative border-white border-[12px]'>
                        <div className='absolute z-10 p-4'>
                            <h2 className='text-5xl relative font-black'>
                                Boost Your ROI with Apptunix
                                <p className='font-normal text-xl'>
                                    Our Blockchain App Development Company Curate Applications
                                    <span className='block'>
                                        For Industries Across The World
                                    </span>
                                </p>

                            </h2>
                            <div className='flex flex-row justify-between mt-6'>
                                <button className='btn bg-gradiBg' onClick={handleClick}>Schedule a Call! <span><EastOutlinedIcon /></span></button>
                            </div>
                        </div>
                        <figure className='object-contain'>
                            <img src={Blockchain} alt="CustomMobile" className='rounded-3xl h-[280px] w-[100%]' />
                        </figure>
                    </div>
                    <div className='mt-[-120px] pt-[200px] bg-[#002033]'>
                        <div className='text-center text-white'>
                            <h2 className='text-5xl font-black'>Embark Success with Scalable &amp; Secure <span className="block">Blockchain Development Services</span></h2>
                            <p className='text-xl font-normal leading-8 pt-3'>Get the best consultation and solutions to achieve your vision with transparent &amp; decentralized technology. <span className="block">Apptunix strives to bring you innovative applications that are accessible, appealing, and functional.</span></p>
                        </div>
                        <div>
                            <BlockchainServiceCards />
                        </div>
                    </div>
                </div>
            </section>
            {/* Blockchain Network support */}
            <section className='container'>
                <BlockchainNetworkSupport />
            </section>
            <section>
                <div className=''>
                    <div className='text-center mt-32'>
                        <h2 className='text-5xl font-black'>Diversified Software Development <span className="block">Catering Every Industry</span></h2>
                        <p className='text-xl font-normal leading-8 pt-3'>From healthcare and finance to video games and dating apps, our blockchain software development company flaunts expertise in every business niche.</p>
                    </div>
                    <div>
                        <Swiper
                            spaceBetween={0}
                            centeredSlides={true}
                            loop={true}
                            autoplay={{
                                delay: 25000,
                                disableOnInteraction: false,
                            }}

                            navigation={true}
                            modules={[Autoplay, Navigation]}
                            className="mySwiper" style={
                                { paddingBottom: '10%' }
                            }
                            breakpoints={{
                                960: {
                                    slidesPerView: 3,
                                },
                                760: {
                                    slidesPerView: 2,
                                },
                                350: {
                                    slidesPerView: 1,
                                },
                            }}
                        >
                            <SwiperSlide className='rounded-xl py-3 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Food}
                                        alt="Food"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white w-1/2 ps-4">
                                            Food & Restaurant
                                            <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />
                                        </h3>
                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={RealEstate}
                                        alt="RealEstate"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white w-1/2 ps-4">
                                            Real Estate
                                            <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />
                                        </h3>
                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-3 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={SocialNetwork}
                                        alt="SocialNetwork"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            Social Network
                                            <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />
                                        </h3>
                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Ecommerce}
                                        alt="Ecommerce"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4">
                                            E-Commerce
                                            <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />
                                        </h3>
                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Ondemand}
                                        alt="Ondemand"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            On Demand Service
                                            <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />
                                        </h3>
                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Education}
                                        alt="Education"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            Education 7 eLearning
                                        </h3>
                                        <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />

                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Enterprises}
                                        alt="Enterprises"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            Enterprises
                                        </h3>
                                        <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />

                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={EventsandTickets}
                                        alt="EventsandTickets"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            Events & Tickets
                                        </h3>
                                        <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />

                                    </div>
                                </div>
                            </SwiperSlide>

                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Sports}
                                        alt="Sports"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            Sports & Entertainment
                                        </h3>
                                        <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />

                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Transport}
                                        alt="Transport"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4">
                                            Transport & Automotive
                                        </h3>
                                        <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10 w-1/2" />

                                    </div>
                                </div>
                            </SwiperSlide>
                            <SwiperSlide className='rounded-xl py-3 px-4 hover:cursor-grab'>
                                <div className="relative">
                                    <img
                                        src={Health}
                                        alt="Support"
                                    />
                                    <div className="w-full absolute bottom-2">
                                        <h3 className="text-3xl font-bold text-white ps-4 w-1/2">
                                            Healthcare & Fitness
                                        </h3>
                                        <hr className="w-[100px] h-1 bg-white ms-2 my-4 text-white md:my-10" />
                                    </div>
                                </div>
                            </SwiperSlide>
                        </Swiper>

                    </div>
                </div>
            </section>
            <div className='container'>
                <div className='absolute flex w-[80%] h-[300px] bg-[#eaeaea] rounded-3xl z-20 '>
                    <div className='flex flex-row justify-between'>
                        <div className='p-8 w-11/12'>
                            <h1 className='lg:text-4xl sm:text-3xl font-bold w-full leading-relaxed' style={{ lineHeight: '1.4' }}>Couldn't Find Your Industry?</h1>
                            <p className='text-xl font-normal' style={{ lineHeight: '1.4' }}>Don't worry, our expert will reach out to you with relevant & robust blockchain app development solutions</p>
                            <div className='mt-12'>
                                <button className='text-[20px] p-[12px] font-semibold rounded-lg bg-whiteBg hover:text-white hover:bg-primaryBg transition-all duration-500 ease-in-out'>
                                    Get a Quote &nbsp;<span><EastSharpIcon /></span>
                                </button>
                            </div>
                        </div>
                        <div className='w-1/2'>
                            <figure>
                                <img src={BlockchainCTA1} alt="BlockchainCTA1" className='absolute -top-35 right-12 bottom-0 object-contain h-[350px]' />
                            </figure>
                        </div>
                    </div>
                </div>
            </div>
            <section>
                <div className='bg-[#002033] pt-[240px] mt-[150px] pb-[300px]'>
                    <div className='text-center text-white '>
                        <h2 className='text-5xl font-black'>Our Execution Process</h2>
                        <p className='text-xl font-normal leading-8 pt-3'>Take a look at our Blockchain Development Process that Have Created an Impact on the Industry</p>
                    </div>
                    <div className="container mx-auto w-full h-full text-white ">
                        <div className="relative wrap overflow-hidden p-10 h-full">
                            <div className="border-2-2 absolute border-opacity-20 border-gray-700 h-full border" style={{ left: "50%" }}></div>
                            {/* timeline 1 */}
                            <div className="mb-8 flex justify-between flex-row-reverse items-center w-full left-timeline">
                                <div className="order-1 w-5/12"></div>
                                <div className="z-20 flex items-center order-1 w-6 h-6 rounded-full mr-60">
                                    <div className=''>
                                        <figure>
                                            <svg xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" width="115.118" height="99.048" viewBox="0 0 115.118 99.048">
                                                <defs>
                                                    <linearGradient id="linear-gradient" x1="0.5" x2="0.5" y2="1" gradientUnits="objectBoundingBox">
                                                        <stop offset="0" stop-color="#33b4ff"></stop>
                                                        <stop offset="1" stop-color="#00649e"></stop>
                                                    </linearGradient>
                                                </defs>
                                                <g id="Group_1147504" data-name="Group 1147504" transform="translate(-576 -5931)">
                                                    <path id="Path_1605417" data-name="Path 1605417" d="M21.977,24.568a49.344,49.344,0,1,0,54.971-.324A131.107,131.107,0,0,1,49.545.024L49.524,0l-.2.241A128.851,128.851,0,0,1,21.977,24.568Z" transform="translate(691.118 5931) rotate(90)" fill="url(#linear-gradient)"></path>
                                                    <circle id="Ellipse_50626" data-name="Ellipse 50626" cx="38.5" cy="38.5" r="38.5" transform="translate(587 5942)" fill="#fff"></circle>
                                                    <g id="conversation" transform="translate(599.818 5955.376)">
                                                        <path id="Path_1613448" data-name="Path 1613448" d="M19.249,48.857a6.7,6.7,0,0,1-9.031,0c-2.072,1.2-5.254,4.7-3.551,7.237a2.822,2.822,0,0,0,2.29,1.179H20.5a2.822,2.822,0,0,0,2.29-1.179c1.7-2.53-1.482-6.039-3.543-7.237Z" transform="translate(0 -10.977)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613449" data-name="Path 1613449" d="M20.988,40.7c-.235-6.852-10.111-6.837-10.337,0C10.877,47.51,20.738,47.571,20.988,40.7Z" transform="translate(-1.093 -7.726)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613450" data-name="Path 1613450" d="M39.664,40.7c.247,6.863,10.108,6.811,10.338,0C49.777,33.87,39.9,33.849,39.664,40.7Z" transform="translate(-8.193 -7.726)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613451" data-name="Path 1613451" d="M48.253,48.857a6.686,6.686,0,0,1-9.031,0c-2.06,1.2-5.256,4.7-3.551,7.237a2.822,2.822,0,0,0,2.29,1.179H49.507a2.822,2.822,0,0,0,2.29-1.179c1.7-2.533-1.476-6.037-3.543-7.237Z" transform="translate(-7.098 -10.977)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613452" data-name="Path 1613452" d="M28.019,17.671h5.488l4.865,3.9a.754.754,0,0,0,1.216-.585V17.671h1.959a2.108,2.108,0,0,0,2.1-2.1V6.1a2.1,2.1,0,0,0-2.1-2.1H28.019a2.1,2.1,0,0,0-2.1,2.1v9.467a2.108,2.108,0,0,0,2.1,2.1Z" transform="translate(-4.829)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613453" data-name="Path 1613453" d="M21.648,17.782V13.045H16.5a1.893,1.893,0,0,0-1.892,1.892V22.9A1.894,1.894,0,0,0,16.5,24.794h1.524v2.673a.76.76,0,0,0,1.224.586l4.061-3.258h4.579A1.893,1.893,0,0,0,29.778,22.9V21.386H25.251a3.6,3.6,0,0,1-3.6-3.6Z" transform="translate(-2.061 -2.213)" fill="url(#linear-gradient)"></path>
                                                    </g>
                                                </g>
                                            </svg>                                                                </figure>
                                    </div>
                                </div>
                                <div className="order-1 w-5/12 ps-16 py-4">
                                    <h3 className="mb-3 font-bold text-white text-xl">Blockchain Consultation</h3>
                                    <p className="text-sm font-medium leading-snug tracking-wide text-white text-opacity-100">Your business, goals, pain points and priorities are understood at this point. Multiple brainstorming sessions sketch out existing workflows and future goals.</p>
                                </div>
                            </div>
                            {/* timeline 2 */}
                            <div className="mb-8 flex justify-between items-center w-full right-timeline">
                                <div className="order-1 w-5/12"></div>
                                <div className="z-20 flex items-center order-1 w-8 h-8 rounded-full ms-5">
                                    <div>
                                        <figure>
                                            <svg xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" width="115.118" height="99.048" viewBox="0 0 115.118 99.048">
                                                <defs>
                                                    <linearGradient id="linear-gradient" x1="0.5" y1="1" x2="0.5" gradientUnits="objectBoundingBox">
                                                        <stop offset="0" stop-color="#33b4ff"></stop>
                                                        <stop offset="1" stop-color="#00649e"></stop>
                                                    </linearGradient>
                                                    <linearGradient id="linear-gradient-2" y1="0" y2="1" href="#linear-gradient"></linearGradient>
                                                </defs>
                                                <g id="Group_1147505" data-name="Group 1147505" transform="translate(-758.001 -6193.477)">
                                                    <path id="Path_1605420" data-name="Path 1605420" d="M21.977,90.55a49.344,49.344,0,1,1,54.971.324,131.107,131.107,0,0,0-27.4,24.22l-.021.024-.2-.241A128.851,128.851,0,0,0,21.977,90.55Z" transform="translate(873.119 6193.477) rotate(90)" fill="url(#linear-gradient)"></path>
                                                    <ellipse id="Ellipse_50629" data-name="Ellipse 50629" cx="38.5" cy="38.5" rx="38.5" ry="38.5" transform="translate(785.119 6205.477)" fill="#fff"></ellipse>
                                                    <g id="bulb" transform="translate(799.343 6221.562)">
                                                        <rect id="Rectangle_179694" data-name="Rectangle 179694" width="5.451" height="2.544" rx="1.272" transform="translate(13.395 5.189) rotate(-149.999)" fill="url(#linear-gradient-2)"></rect>
                                                        <rect id="Rectangle_179695" data-name="Rectangle 179695" width="2.544" height="5.451" rx="1.272" transform="translate(9.945 15.366) rotate(-120.001)" fill="url(#linear-gradient-2)"></rect>
                                                        <rect id="Rectangle_179696" data-name="Rectangle 179696" width="2.544" height="5.451" rx="1.272" transform="translate(32.813 5.191) rotate(-120.001)" fill="url(#linear-gradient-2)"></rect>
                                                        <rect id="Rectangle_179697" data-name="Rectangle 179697" width="5.451" height="2.544" rx="1.272" transform="translate(36.262 15.365) rotate(-149.999)" fill="url(#linear-gradient-2)"></rect>
                                                        <path id="Path_1613454" data-name="Path 1613454" d="M34.041,22.286v.7a3.271,3.271,0,0,1-6.541,0v-.7Z" transform="translate(-7.667 -6.27)" fill="url(#linear-gradient-2)"></path>
                                                        <path id="Path_1613455" data-name="Path 1613455" d="M29.268.25a7.262,7.262,0,0,1,3.769,13.472h-2.5V8.79A1.272,1.272,0,1,0,28,8.79v4.932H25.5A7.262,7.262,0,0,1,29.268.25Z" transform="translate(-6.165 -0.25)" fill="url(#linear-gradient-2)"></path>
                                                        <rect id="Rectangle_179698" data-name="Rectangle 179698" width="5.087" height="17.804" rx="1.75" transform="translate(34.12 46.674) rotate(-135)" fill="url(#linear-gradient-2)"></rect>
                                                        <path id="Path_1613456" data-name="Path 1613456" d="M13.6,30.42l6.387,7.612a4.9,4.9,0,0,0,3.758,1.752h8.606a1.272,1.272,0,1,0,0-2.544H24.927a2.544,2.544,0,1,1,0-5.088h14.06a8.482,8.482,0,0,1,6.039,2.5l3.814,3.814-9.508,9.508-1.9-1.9a1.626,1.626,0,0,0-1.156-.478H22.5a7.043,7.043,0,0,1-5.567-2.7L9.643,33.636a2.552,2.552,0,1,1,3.96-3.219Z" transform="translate(-9.071 -8.234)" fill="url(#linear-gradient-2)"></path>
                                                    </g>
                                                </g>
                                            </svg>                                                                </figure>
                                    </div>
                                </div>
                                <div className="order-1 w-5/12 ps-16 py-4">
                                    <h3 className="mb-3 font-bold text-xl">Strategy and Solution Design</h3>
                                    <p className="text-sm leading-snug tracking-wide ">After gathering your requirements in a whiteboard session, we start developing, creating, and testing your platform or product with real users.</p>
                                </div>
                            </div>
                            {/* timeline 3 */}
                            <div className="mb-8 flex justify-between flex-row-reverse items-center w-full left-timeline">
                                <div className="order-1 w-5/12"></div>
                                <div className="z-20 flex items-center order-1 w-6 h-6 rounded-full mr-60">
                                    <div>
                                        <figure>
                                            <svg xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" width="115.118" height="99.048" viewBox="0 0 115.118 99.048">
                                                <defs>
                                                    <linearGradient id="linear-gradient" x1="0.5" x2="0.5" y2="1" gradientUnits="objectBoundingBox">
                                                        <stop offset="0" stop-color="#33b4ff"></stop>
                                                        <stop offset="1" stop-color="#00649e"></stop>
                                                    </linearGradient>
                                                </defs>
                                                <g id="Group_1147506" data-name="Group 1147506" transform="translate(-576 -6420)">
                                                    <path id="Path_1605418" data-name="Path 1605418" d="M21.977,24.568a49.344,49.344,0,1,0,54.971-.324A131.107,131.107,0,0,1,49.545.024L49.524,0l-.2.241A128.851,128.851,0,0,1,21.977,24.568Z" transform="translate(691.118 6420) rotate(90)" fill="url(#linear-gradient)"></path>
                                                    <circle id="Ellipse_50627" data-name="Ellipse 50627" cx="38.5" cy="38.5" r="38.5" transform="translate(587 6432)" fill="#fff"></circle>
                                                    <g id="developing" transform="translate(602.758 6447.926)">
                                                        <path id="Path_1613457" data-name="Path 1613457" d="M5.8,43.28H6.6V54.56H9.252V43.28h.793l-2.12-3.393Z" transform="translate(-0.944 -12.411)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613458" data-name="Path 1613458" d="M52.6,18.56h2.654V7.28h.793l-2.12-3.393L51.805,7.28H52.6Z" transform="translate(-16.421 -0.298)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613459" data-name="Path 1613459" d="M33.57,29.938A11.636,11.636,0,0,0,26.575,9H24.639a11.636,11.636,0,0,0-6.994,20.938V26.915H20.3v4.566l.664.332v2.4H24.28V28.242h2.654v5.972h3.318v-2.4l.664-.332V21.607H33.57ZM32.242,18.953a2.626,2.626,0,0,1-1.34-.376l-3.016,3.016a2.626,2.626,0,0,1,.376,1.34,2.649,2.649,0,0,1-5.215.664H20.114a1.327,1.327,0,1,1,0-1.327h2.932a2.626,2.626,0,0,1,3.9-1.615l3.016-3.016a2.626,2.626,0,0,1-.376-1.34,2.654,2.654,0,1,1,2.654,2.654Z" transform="translate(-3.365 -2.019)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613460" data-name="Path 1613460" d="M28,49h5.308v1.327H28Z" transform="translate(-8.412 -15.477)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613461" data-name="Path 1613461" d="M25.664,53H25v.664a4.645,4.645,0,0,0,9.289,0V53H25.664Z" transform="translate(-7.402 -16.823)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613462" data-name="Path 1613462" d="M4.394,15.654l1.876,1.877.03-.03a1.936,1.936,0,0,1,2.108-.419,12.849,12.849,0,0,1,.406-2.006,4.641,4.641,0,1,1,5.463-7.357,12.884,12.884,0,0,1,3.206-1.5L15.654,4.394l-.03.03a1.961,1.961,0,0,1-3.335-1.382V3H9.635v.042A1.961,1.961,0,0,1,6.3,4.423l-.03-.029L4.394,6.271l.03.03A1.961,1.961,0,0,1,3.042,9.635H3v2.654h.042a1.961,1.961,0,0,1,1.381,3.335Z" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613463" data-name="Path 1613463" d="M15.207,12.433A1.963,1.963,0,0,0,13.991,12a1.989,1.989,0,0,0-1.153,3.612A13.033,13.033,0,0,1,15.207,12.433Z" transform="translate(-3.028 -3.028)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613464" data-name="Path 1613464" d="M52,38.608a3.2,3.2,0,0,1,.111-2.706l-2.068-2.068a3.2,3.2,0,0,1-2.383.224,12.877,12.877,0,0,1-.933,1.784A6.633,6.633,0,1,1,40.7,47.635a5.95,5.95,0,0,1-.525,2.065,3.231,3.231,0,0,1,.572.17,3.192,3.192,0,0,1,1.833,1.991H45.5a3.224,3.224,0,0,1,4.541-1.88l2.069-2.068a3.224,3.224,0,0,1,1.88-4.542V40.445A3.206,3.206,0,0,1,52,38.608Z" transform="translate(-12.508 -10.375)" fill="url(#linear-gradient)"></path>
                                                        <path id="Path_1613465" data-name="Path 1613465" d="M41.416,42.828l-.593.572v1.3a1.318,1.318,0,0,1-.349.889A3.981,3.981,0,1,0,45.1,40.179a13,13,0,0,1-3.484,2.548Z" transform="translate(-12.609 -12.51)" fill="url(#linear-gradient)"></path>
                                                        <circle id="Ellipse_50704" data-name="Ellipse 50704" cx="1" cy="1" r="1" transform="translate(21.242 20.074)" fill="url(#linear-gradient)"></circle>
                                                        <circle id="Ellipse_50705" data-name="Ellipse 50705" cx="0.5" cy="0.5" r="0.5" transform="translate(28.242 14.074)" fill="url(#linear-gradient)"></circle>
                                                    </g>
                                                </g>
                                            </svg>                                                                </figure>
                                    </div>
                                </div>
                                <div className="order-1 w-5/12 px-6 py-4">
                                    <h3 className="mb-3 font-bold text-white text-xl">Future-Ready Development</h3>
                                    <p className="text-sm font-medium leading-snug tracking-wide text-white">This step involves programming and coding depending on your designs. Alpha, Beta, and Release are the stages of our development lifecycle.</p>
                                </div>
                            </div>
                            {/* timeline 4 */}
                            <div className="mb-8 flex justify-between items-center w-full right-timeline">
                                <div className="order-1 w-5/12"></div>
                                <div className="z-20 flex items-center order-1 w-6 h-6 rounded-full ms-5">
                                    <div>
                                        <figure>
                                            <svg xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" width="115.118" height="99.048" viewBox="0 0 115.118 99.048">
                                                <defs>
                                                    <linearGradient id="linear-gradient" x1="0.5" y1="1" x2="0.5" gradientUnits="objectBoundingBox">
                                                        <stop offset="0" stop-color="#33b4ff"></stop>
                                                        <stop offset="1" stop-color="#00649e"></stop>
                                                    </linearGradient>
                                                    <linearGradient id="linear-gradient-2" y1="0" y2="1" href="#linear-gradient"></linearGradient>
                                                </defs>
                                                <g id="Group_1147508" data-name="Group 1147508" transform="translate(-758.001 -6652.477)">
                                                    <g id="Group_1147507" data-name="Group 1147507">
                                                        <path id="Path_1605422" data-name="Path 1605422" d="M21.977,90.55a49.344,49.344,0,1,1,54.971.324,131.107,131.107,0,0,0-27.4,24.22l-.021.024-.2-.241A128.851,128.851,0,0,0,21.977,90.55Z" transform="translate(873.119 6652.477) rotate(90)" fill="url(#linear-gradient)"></path>
                                                        <ellipse id="Ellipse_50631" data-name="Ellipse 50631" cx="38.5" cy="38.5" rx="38.5" ry="38.5" transform="translate(785 6664)" fill="#fff"></ellipse>
                                                        <g id="good-quality" transform="translate(798.765 6675.681)">
                                                            <path id="Path_1613466" data-name="Path 1613466" d="M19.45,38.968h.817a2.45,2.45,0,1,0,0,4.9h.817a2.45,2.45,0,1,0,0,4.9H21.9a2.45,2.45,0,1,0,0,4.9H42.319V35.7c-.441,0-7.212-2.034-8.984-7.351S31.538,21,28.434,21c-2.45,0-2.45,4.688-2.45,7.351s2.45,5.717,2.45,5.717H19.45a2.45,2.45,0,0,0,0,4.9Z" transform="translate(-8.833 -4.665)" fill="url(#linear-gradient-2)"></path>
                                                            <rect id="Rectangle_179699" data-name="Rectangle 179699" width="8" height="23" transform="translate(34.235 27.319)" fill="url(#linear-gradient-2)"></rect>
                                                            <path id="Path_1613467" data-name="Path 1613467" d="M18.85,21.082l-1.865-3.731,3.576-1.43a.808.808,0,0,0,.508-.751v-.279a.808.808,0,0,0-.808-.808H16.167l-.687-3.43A.808.808,0,0,0,14.688,10h-.294a.808.808,0,0,0-.8.666l-.612,3.434-4.176-.021A.809.809,0,0,0,8,14.893v.275a.808.808,0,0,0,.508.751l3.576,1.433-1.865,3.731a.808.808,0,0,0,.722,1.17h0a.805.805,0,0,0,.56-.226L14.534,19.1l3.033,2.924a.805.805,0,0,0,.561.226h0a.808.808,0,0,0,.722-1.17Z" transform="translate(19.769 -2.65)" fill="url(#linear-gradient-2)"></path>
                                                            <path id="Path_1613468" data-name="Path 1613468" d="M52.85,21.082l-1.865-3.731,3.576-1.43a.808.808,0,0,0,.508-.751v-.279a.808.808,0,0,0-.808-.808H50.167l-.687-3.43A.808.808,0,0,0,48.688,10h-.294a.808.808,0,0,0-.8.666l-.612,3.434-4.176-.021a.809.809,0,0,0-.811.809v.275a.808.808,0,0,0,.508.751l3.576,1.433-1.865,3.731a.808.808,0,0,0,.722,1.17h0a.805.805,0,0,0,.56-.226L48.534,19.1l3.033,2.924a.805.805,0,0,0,.561.226h0a.808.808,0,0,0,.722-1.17Z" transform="translate(-42 -2.65)" fill="url(#linear-gradient-2)"></path>
                                                            <path id="Path_1613469" data-name="Path 1613469" d="M36.362,14.482l-1.928-4.5,4.3-1.434a.875.875,0,0,0,.6-.83V7.475a.875.875,0,0,0-.751-.866L33.618,5.9,32.183,1.6a.875.875,0,0,0-.83-.6h-.372a.875.875,0,0,0-.83.6L28.717,5.9l-4.966.71A.875.875,0,0,0,23,7.476v.245a.875.875,0,0,0,.6.83l4.3,1.433-1.927,4.5a.875.875,0,0,0,.8,1.219h0a.873.873,0,0,0,.546-.192l3.844-3.075,3.844,3.075a.873.873,0,0,0,.546.192h0a.875.875,0,0,0,.8-1.219Z" transform="translate(-10.749 -1)" fill="url(#linear-gradient-2)"></path>
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>                                                                </figure>
                                    </div>
                                </div>
                                <div className="order-1 rounded-lg w-5/12 px-12 py-4">
                                    <h3 className="mb-3 font-bold text-xl">Aggressive Quality Control</h3>
                                    <p className="text-sm leading-snug tracking-wide">Each version of your product or platform undergoes a data-derived validation and in-depth QA testing to assure market readiness.</p>
                                </div>
                            </div>
                            {/* timeline 5 */}
                            <div className="mb-8 flex justify-between flex-row-reverse items-center w-full left-timeline">
                                <div className="order-1 w-5/12"></div>
                                <div className="z-20 flex items-center order-1 w-6 h-6 rounded-full mr-60">
                                    <div>
                                        <figure>
                                            <svg xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" width="115.118" height="99.048" viewBox="0 0 115.118 99.048">
                                                <defs>
                                                    <linearGradient id="linear-gradient" x1="0.5" x2="0.5" y2="1" gradientUnits="objectBoundingBox">
                                                        <stop offset="0" stop-color="#33b4ff"></stop>
                                                        <stop offset="1" stop-color="#00649e"></stop>
                                                    </linearGradient>
                                                </defs>
                                                <g id="Group_1147509" data-name="Group 1147509" transform="translate(-576 -6926)">
                                                    <path id="Path_1605419" data-name="Path 1605419" d="M21.977,24.568a49.344,49.344,0,1,0,54.971-.324A131.107,131.107,0,0,1,49.545.024L49.524,0l-.2.241A128.851,128.851,0,0,1,21.977,24.568Z" transform="translate(691.118 6926) rotate(90)" fill="url(#linear-gradient)"></path>
                                                    <circle id="Ellipse_50628" data-name="Ellipse 50628" cx="38.5" cy="38.5" r="38.5" transform="translate(587 6938)" fill="#fff"></circle>
                                                    <g id="Icon" transform="translate(603.787 6953.811)">
                                                        <path id="Path_1613470" data-name="Path 1613470" d="M41.426,19.742v3.943a1.973,1.973,0,0,1-1.971,1.971h-2.81a15.272,15.272,0,0,1-1.586,3.823l1.989,1.995a1.975,1.975,0,0,1,0,2.782l-2.793,2.792a2.013,2.013,0,0,1-2.782,0l-1.994-1.988a15.272,15.272,0,0,1-3.823,1.586v2.81a1.973,1.973,0,0,1-1.971,1.971H19.742a1.973,1.973,0,0,1-1.971-1.971v-2.81a15.479,15.479,0,0,1-2.378-.842.661.661,0,0,1-.2-1.064l2.793-2.8a.658.658,0,0,1,.654-.165,10.694,10.694,0,0,0,3.071.452A10.514,10.514,0,1,0,11.2,21.713a10.679,10.679,0,0,0,.452,3.064.656.656,0,0,1-.165.653l-2.8,2.8a.661.661,0,0,1-1.064-.2,15.536,15.536,0,0,1-.842-2.378H3.971A1.973,1.973,0,0,1,2,23.684V19.742A1.973,1.973,0,0,1,3.971,17.77h2.81a15.279,15.279,0,0,1,1.586-3.824L6.378,11.952a1.975,1.975,0,0,1,0-2.782L9.171,6.378a2.013,2.013,0,0,1,2.782,0l1.994,1.988A15.272,15.272,0,0,1,17.77,6.781V3.971A1.973,1.973,0,0,1,19.742,2h3.943a1.973,1.973,0,0,1,1.971,1.971v2.81a15.272,15.272,0,0,1,3.823,1.586l1.995-1.989a2.013,2.013,0,0,1,2.782,0l2.792,2.793a1.974,1.974,0,0,1,0,2.782l-1.988,1.993a15.279,15.279,0,0,1,1.586,3.824h2.81a1.973,1.973,0,0,1,1.971,1.971ZM29.2,18.359A.662.662,0,0,0,28.11,18.1l-2.99,2.99-2.091-.7-.7-2.091,2.99-2.99a.662.662,0,0,0-.256-1.088,6.561,6.561,0,0,0-8.435,7.92L3.02,35.76a3.285,3.285,0,0,0,4.646,4.646L21.278,26.794a6.561,6.561,0,0,0,7.92-8.435Z" fill="url(#linear-gradient)"></path>
                                                    </g>
                                                </g>
                                            </svg>
                                        </figure>
                                    </div>
                                </div>
                                <div className="order-1 rounded-lg w-5/12 px-6 py-4">
                                    <h3 className="mb-3 font-bold text-white text-xl">Launch and Maintenance</h3>
                                    <p className="text-sm font-medium leading-snug tracking-wide text-white text-opacity-100">Your product or platform launches. The developers at our blockchain development company publish your product once approved. Cloud and on-premise hosting are our speciality.</p>
                                </div>
                            </div>
                            {/* timeline 6 */}
                            <div className="mb-8 flex justify-between items-center w-full right-timeline">
                                <div className="order-1 w-5/12"></div>
                                <div className="z-20 flex items-center order-1 ms-5 w-6 h-6 rounded-full">
                                    <div>
                                        <figure>
                                            <svg xmlns="http://www.w3.org/2000/svg" xlink="http://www.w3.org/1999/xlink" width="115.118" height="99.048" viewBox="0 0 115.118 99.048">
                                                <defs>
                                                    <linearGradient id="linear-gradient" x1="0.5" y1="1" x2="0.5" gradientUnits="objectBoundingBox">
                                                        <stop offset="0" stop-color="#33b4ff"></stop>
                                                        <stop offset="1" stop-color="#00649e"></stop>
                                                    </linearGradient>
                                                    <linearGradient id="linear-gradient-2" y1="0" y2="1" href="#linear-gradient"></linearGradient>
                                                </defs>
                                                <g id="Group_1147510" data-name="Group 1147510" transform="translate(-758.001 -7169.477)">
                                                    <path id="Path_1605423" data-name="Path 1605423" d="M21.977,90.55a49.344,49.344,0,1,1,54.971.324,131.107,131.107,0,0,0-27.4,24.22l-.021.024-.2-.241A128.851,128.851,0,0,0,21.977,90.55Z" transform="translate(873.119 7169.477) rotate(90)" fill="url(#linear-gradient)"></path>
                                                    <ellipse id="Ellipse_50632" data-name="Ellipse 50632" cx="38.5" cy="38.5" rx="38.5" ry="38.5" transform="translate(785 7181.564)" fill="#fff"></ellipse>
                                                    <g id="XMLID_2_" transform="translate(781.258 7201)">
                                                        <g id="Group_1147456" data-name="Group 1147456" transform="translate(25.274)">
                                                            <g id="Group_1147455" data-name="Group 1147455" transform="translate(0)">
                                                                <path id="Path_1613471" data-name="Path 1613471" d="M53,281.71a8.292,8.292,0,0,1-6.712,3.425H42.425a3.09,3.09,0,0,1-2.9-2.035,9.806,9.806,0,0,1-1.562-.617,10.518,10.518,0,0,1-2.917-2.159,12.455,12.455,0,0,0-9.768,12.161v.778a1.938,1.938,0,0,0,1.938,1.938H57.272a1.938,1.938,0,0,0,1.938-1.937v-.778A12.446,12.446,0,0,0,53,281.71Z" transform="translate(-25.274 -257.071)" fill="url(#linear-gradient-2)"></path>
                                                                <path id="Path_1613472" data-name="Path 1613472" d="M93.814,19.259a2.205,2.205,0,0,0,1.933-1.143l.03.081.009.024a8.611,8.611,0,0,0,4.855,5.112,3.086,3.086,0,0,1,2.615-1.446h3.867a2.165,2.165,0,0,0,1.059-.285,4.37,4.37,0,0,0,1.249-1.443,11.151,11.151,0,0,0,.967-2.044,2.217,2.217,0,0,0,.61.7v.948a3.89,3.89,0,0,1-3.886,3.886h-3.867a1.324,1.324,0,1,0,0,2.647h3.867a6.54,6.54,0,0,0,6.533-6.533v-.948a2.2,2.2,0,0,0,.882-1.765V11.531a2.2,2.2,0,0,0-.916-1.789,10.583,10.583,0,0,0-21.1,0,2.2,2.2,0,0,0-.916,1.789v5.522A2.207,2.207,0,0,0,93.814,19.259Zm9.259-16.611a7.947,7.947,0,0,1,7.9,7.149,2.214,2.214,0,0,0-.62.766c-1.249-3.259-4.037-5.528-7.277-5.528-3.309,0-6.053,2.347-7.272,5.515l0,.013a2.214,2.214,0,0,0-.62-.766A7.947,7.947,0,0,1,103.074,2.647Z" transform="translate(-86.106)" fill="url(#linear-gradient-2)"></path>
                                                            </g>
                                                        </g>
                                                    </g>
                                                </g>
                                            </svg>
                                        </figure>
                                    </div>
                                </div>
                                <div className="order-1 rounded-lg w-5/12 ps-16 py-4">
                                    <h3 className="mb-3 font-bold text-xl w-full">Support and Upgrades</h3>
                                    <p className="text-sm leading-snug tracking-wide">We maintain and optimize products and platforms, launch market strategies, and provide support to ensure continual improvement.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* closing thinking card */}
                <div className='container mt-[-160px] pb-[320px]'>
                    <div className='absolute flex w-[80%] h-[280px] bg-[#eaeaea] rounded-3xl z-20 '>
                        <div className='flex flex-row justify-between'>
                            <div className='p-8 w-[90%]'>
                                <h1 className='lg:text-4xl sm:text-3xl font-bold w-full leading-relaxed' style={{ lineHeight: '1.4' }}>We Practice What We Preach, <span className='block'>We Deliver What We Promise.</span></h1>
                                <p className='text-xl font-normal' style={{ lineHeight: '1.4' }}>Witness the Revolution with Apptunix and Innovate Your Business.</p>
                                <div className='mt-3'>
                                    <button className='text-[20px] p-[12px] font-semibold rounded-lg bg-whiteBg hover:text-white hover:bg-primaryBg transition-all duration-500 ease-in-out'>
                                        Light up your Deal &nbsp;<span><EastSharpIcon /></span>
                                    </button>
                                </div>
                            </div>
                            <div>
                                <figure>
                                    <img src={Blockchain2} alt="BlockchainCTA3" className='absolute right-12 bottom-0 object-contain h-[280px]' />
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            {/* reuseable component section */}
            <section className='mt-20'>
                <ChooseUsCards />
            </section>
            <section className='mt-20'>
                <RecentAchivements />
            </section>
            {/* faq Section */}
            <section>
                <div data-aos="fade-up" className="container flex flex-col items-center justify-between gap-4 md:py-[60px] sm:py-[20px]">
                    <span className="md:text-4xl sm:text-xl font-bold md:mb-4 sm:mb-2">FAQ’s</span>
                    <Accordion className="bg-white shadow-custom rounded-lg border-[none] text-left md:px-5 sm:px-3" open={open === 1} icon={<Icon id={1} open={open} />}>
                        <AccordionHeader className="md:text-2xl sm:text-[15px] font-bold hover:text-primaryText" onClick={() => handleOpen(1)}>How much does it cost to build a blockchain app?</AccordionHeader>
                        <AccordionBody className="text-text md:text-lg sm:text-sm">
                            There is no one-size-fits-all blockchain solution. Therefore, the cost to develop a blockchain solution – and hiring a blockchain development company – varies. Availing blockchain app development services starts from $5,000 and goes up to $200,000 or more.
                        </AccordionBody>
                    </Accordion>

                    <Accordion className="bg-white shadow-custom rounded-lg border-[none] text-left md:px-5 sm:px-3" open={open === 2} icon={<Icon id={2} open={open} />}>
                        <AccordionHeader className="md:text-2xl sm:text-[15px] font-bold hover:text-primaryText" onClick={() => handleOpen(2)}>

                            How long does it take to develop a blockchain app?
                        </AccordionHeader>
                        <AccordionBody className="text-text text-lg">
                            Although the exact time required for blockchain application development varies depending on several factors like the scope of the project, the type of technologies used, and the platform chosen, the development of a blockchain application will require 6 to 8 months.
                        </AccordionBody>
                    </Accordion>
                    <Accordion className="bg-white shadow-custom rounded-lg border-[none] text-left md:px-5 sm:px-3" open={open === 3} icon={<Icon id={3} open={open} />}>
                        <AccordionHeader className="md:text-2xl sm:text-[15px] font-bold hover:text-primaryText" onClick={() => handleOpen(3)}>
                            Which blockchain is best for app development?
                        </AccordionHeader>
                        <AccordionBody className="text-text text-lg">
                            There are several types of blockchain technologies that can be used for building different types of applications. A blockchain app development company may provide Blockchain development in Bitcoin, Ethereum, Solana, Avalanche, EOS, and other blockchain networks.
                        </AccordionBody>
                    </Accordion>

                    <Accordion className="bg-white shadow-custom rounded-lg border-[none] text-left md:px-5 sm:px-3" open={open === 4} icon={<Icon id={4} open={open} />}>
                        <AccordionHeader className="md:text-2xl sm:text-[15px] font-bold hover:text-primaryText" onClick={() => handleOpen(4)}>
                            What are the seven steps of a blockchain process?
                        </AccordionHeader>
                        <AccordionBody className="text-text text-lg ">
                            Identification of your business niche, workflow design for blockchain integration, developing a POC, choosing a blockchain network, deciding between public and private blockchains, selecting a consensus mechanism, and final development are the seven steps that a blockchain development company follows.
                        </AccordionBody>
                    </Accordion>
                    <Accordion className="bg-white shadow-custom rounded-lg border-[none] text-left md:px-5 sm:px-3" open={open === 4} icon={<Icon id={4} open={open} />}>
                        <AccordionHeader className="md:text-2xl sm:text-[15px] font-bold hover:text-primaryText" onClick={() => handleOpen(4)}>
                            Who is the best blockchain development company for hire?
                        </AccordionHeader>
                        <AccordionBody className="text-text text-lg ">
                            Apptunix is a leading, web3-ready developer specializing in blockchain, metaverse, Defi, and NFT dApp platform development services. We are a reputed blockchain app development company offering services around the globe.
                        </AccordionBody>
                    </Accordion>
                </div>
            </section>
            <section>
                <ContactForm/>
            </section>
        </>
    )
}








<button className='absolute lg:right-[210px] sm:right-0 tablet:  top-3 w-10 h-10 rounded-full bg-formBg hover:bg-danger hover:text-white flex items-center justify-center'
onClick={onClose}>
<CloseIcon /></button>