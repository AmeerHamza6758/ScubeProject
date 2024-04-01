import React, { useEffect, useState } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Blockchain from 'assets/png/blockchain development/blkchn_cta1.jpg'
import BlockchainServiceCards from 'component/BlockchainServiceCards.jsx';
import blockChainDevServices from 'assets/nav/blockChainServices.webp'
import blockcainSecurityGif from 'assets/video/web-design1.gif'

import 'swiper/css';
import { Swiper, SwiperSlide } from 'swiper/react';
// import required modules
import { Autoplay, Navigation } from 'swiper/modules';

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
import EngagementModel from 'Pages/EngagementModel';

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

    const [open, setOpen] = useState(0);
    const handleOpen = (value) => setOpen(open === value ? 0 : value);
    const [isEngagementModelOpen, setEngagementModelOpen] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1200,
            delay: 300,
            once: true,
        });
    }, []);
    return (
        <>
            <section className='container mx-auto'>
                <div className='flex md:flex-row sm:flex-col justify-between gap-y-4 items-center md:py-5 sm:py-5'>
                    <div data-aos="fade-up" className='md:w-[60%] md:space-y-4'>
                        <h1 className='md:text-5xl tablet:text-4xl sm:text-2xl font-extrabold tracking-wide' style={{ lineHeight: '1.2' }}>
                            <span className='text-primaryText'>
                                Decentralized Ecosystem
                            </span>
                            <span>with Secured Blockchain App Development services
                            </span>
                        </h1>
                        <p className='md:text-xl sm:text-base tablet:text-lg font-normal pt-2'>
                            Reap the Potential of the Incredible Blockchain Era with
                            Transformative Tech-Driven Solutions & Evolve Your Enterprise For a
                            Better Future
                        </p>
                        <div className='md:pt-10 tablet:pt-8 sm:pt-5'>
                            <button className='btn bg-gradiBg'
                                onClick={() => setEngagementModelOpen(true)}>
                                Get a Quote &nbsp;<span><EastSharpIcon /></span>
                            </button>
                        </div>
                    </div>
                    <div data-aos="zoom-in" className='md:w-[40%]'>
                        <figure>
                            <img src={blockcainSecurityGif} alt="blockcainSecurityGif" />
                        </figure>
                    </div>
                </div>
            </section>

            <section className=''>
                <div className='border-white text-white mt-6 mx-14 rounded-3xl relative border-white border-[12px]'>
                    <div data-aos="fade-up-right" className='absolute p-4 tablet:space-y-6 sm:space-y-4'>
                        <h2 className='md:text-5xl tablet:text-4xl sm:text-xl relative font-black'>
                            Boost Your ROI with SCube </h2>
                        <p className='font-normal tablet:text-xl sm:text-base'>
                            Our Blockchain App Development Company Curate Applications
                            <span className='block'>
                                For Industries Across The World
                            </span>
                        </p>

                        <div className='flex flex-row justify-between tablet:mt-6'>
                            <button className='btn bg-gradiBg sm:text-base tablet:text-xl'
                                onClick={() => setEngagementModelOpen(true)}>
                                Schedule a Call! &nbsp;<span><EastSharpIcon /></span>
                            </button>
                        </div>
                    </div>
                    <figure className='object-contain'>
                        <img src={Blockchain} alt="CustomMobile" className='rounded-3xl h-[280px] w-[100%]' />
                    </figure>
                </div>
                <div className='mt-[-120px] tablet:pt-[200px] sm:pt-[150px] bg-[#002033] space-y-5'>
                    <div data-aos="fade-up" className='container text-center text-white'>
                        <h2 className='md:text-5xl tablet:text-3xl sm:text-xl font-black'>Embark Success with Scalable &amp; Secure <span className="md:block">Blockchain Development Services</span></h2>
                        <p className='md:text-xl font-normal tablet:leading-8 pt-3'>Get the best consultation and solutions to achieve your vision with transparent &amp; decentralized technology. <span className="block">SCube strives to bring you innovative applications that are accessible, appealing, and functional.</span></p>
                    </div>
                    <div>
                        <BlockchainServiceCards />
                    </div>
                </div>
            </section>

            {/* BlockChain Dev services */}
            <div className='container mx-auto'>
                <div className='flex tablet:flex-row sm:flex-col gap-x-10 py-5 h-full w-full'>
                    <div className="tablet:w-[40%]">
                        <div style={{ position: 'sticky', top: '50px' }}>
                            <div data-aos="zoom-in-right" class="flex flex-col items-start justify-center gap-y-10 py-5 ">
                                <h2 class="md:text-5xl tablet:text-4xl sm:text-2xl font-black">Blockchain <span class="tablet:block">Networks We</span> Support</h2>
                                <figure className='animate-pulse'>
                                    <img className='sm:w-3/4 sm:mx-auto md:mx-0' src={blockChainDevServices} alt="Blockchain Development Support" />
                                </figure>
                            </div>
                        </div>
                    </div>

                    <ul className='tablet:block sm:hidden tablet:w-[60%]'>
                        <li className='flex flex-row gap-[20px] pb-[30px]' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147497" data-name="Group 1147497" transform="translate(-3520 -3694)">
                                        <rect id="Rectangle_179702" data-name="Rectangle 179702" width="201" height="165" rx="10" transform="translate(3520 3694)" fill="#00649e"></rect>
                                        <g id="Group_1147482" data-name="Group 1147482" transform="translate(2503.999 -2441.264)">
                                            <g id="Layer_1" transform="translate(1077.001 6179.264)">
                                                <path id="Path_1613558" data-name="Path 1613558" d="M73.8,57.525,70.783,23.061A10.1,10.1,0,1,0,58.28,9.489H27.93a10.109,10.109,0,1,0-12.5,13.573L12.412,57.525A11.2,11.2,0,1,0,25.909,71.3H60.3A11.2,11.2,0,1,0,73.8,57.525ZM60.307,65.434H25.9a11.2,11.2,0,0,0-7.611-7.767L21.3,23.24a10.109,10.109,0,0,0,7.285-7.881H57.62a10.11,10.11,0,0,0,7.287,7.882l3.011,34.426A11.2,11.2,0,0,0,60.307,65.434ZM67.557,9.263A4.252,4.252,0,1,1,63.3,13.516a4.258,4.258,0,0,1,4.252-4.254Zm-48.9,0A4.252,4.252,0,1,1,14.4,13.516a4.258,4.258,0,0,1,4.251-4.254Zm-3.53,64.469a5.353,5.353,0,1,1,5.351-5.351,5.359,5.359,0,0,1-5.351,5.351Zm55.965,0a5.353,5.353,0,1,1,5.351-5.351A5.359,5.359,0,0,1,71.088,73.732Z" transform="translate(-3.9 -3.393)" fill="#fff"></path>
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'>Polygon</h3>
                                <p className='font-normal sm:text-base md:text-lg'>Simplifying Interoperable Networks to Minimize Network Fees.</p>
                            </div>
                        </li>
                        {/* 2 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147498" data-name="Group 1147498" transform="translate(-2556 -3962)">
                                        <rect id="Rectangle_179725" data-name="Rectangle 179725" width="201" height="165" rx="10" transform="translate(2556 3962)" fill="#00649e"></rect>
                                        <g id="Layer_36" data-name="Layer 36" transform="translate(2609 3996)">
                                            <path id="Path_1613579" data-name="Path 1613579" d="M47.949,95.492C22.572,95.492,2,74.563,2,48.746S22.572,2,47.949,2,93.9,22.929,93.9,48.746C93.87,74.551,73.315,95.463,47.949,95.492Zm0-90.376c-23.685,0-42.886,19.534-42.886,43.63s19.2,43.63,42.886,43.63,42.886-19.534,42.886-43.63c-.027-24.085-19.212-43.6-42.886-43.63Z" fill="#fff"></path>
                                            <path id="Path_1613580" data-name="Path 1613580" d="M45.459,86.511C23.666,86.511,6,68.488,6,46.255S23.666,6,45.459,6,84.918,24.023,84.918,46.255c-.025,22.222-17.677,40.23-39.459,40.255Zm0-77.414C25.343,9.1,9.035,25.733,9.035,46.255S25.343,83.414,45.459,83.414,81.882,66.778,81.882,46.255C81.859,25.743,65.565,9.12,45.459,9.1Z" transform="translate(2.491 2.491)" fill="#fff"></path>
                                            <path id="Path_1613581" data-name="Path 1613581" d="M55.944,49.981H18.622a1.623,1.623,0,0,1-1.246-2.661l8.113-9.736A1.623,1.623,0,0,1,26.736,37H64.057A1.623,1.623,0,0,1,65.3,39.661L57.191,49.4A1.623,1.623,0,0,1,55.944,49.981ZM22.087,46.736h33.1l5.41-6.491H27.5Z" transform="translate(6.61 19.19)" fill="#fff"></path>
                                            <path id="Path_1613582" data-name="Path 1613582" d="M64.057,40.981H26.736A1.623,1.623,0,0,1,25.49,40.4l-8.113-9.736A1.623,1.623,0,0,1,18.622,28H55.944a1.623,1.623,0,0,1,1.248.584L65.3,38.32a1.623,1.623,0,0,1-1.248,2.661ZM27.5,37.736H60.6l-5.41-6.491h-33.1Z" transform="translate(6.61 14.255)" fill="#fff"></path>
                                            <path id="Path_1613583" data-name="Path 1613583" d="M55.944,31.981H18.622a1.623,1.623,0,0,1-1.246-2.661l8.113-9.736A1.623,1.623,0,0,1,26.736,19H64.057A1.623,1.623,0,0,1,65.3,21.661L57.191,31.4A1.623,1.623,0,0,1,55.944,31.981ZM22.087,28.736h33.1l5.41-6.491H27.5Z" transform="translate(6.61 9.321)" fill="#fff"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Solana</h3>
                                <p className='font-normal sm:text-base md:text-lg'>Streamlined Handling of Thousands of Transactions with Proof-of-History (POH) System.</p>
                            </div>
                        </li>
                        {/* 3 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147499" data-name="Group 1147499" transform="translate(-2556 -4185)">
                                        <rect id="Rectangle_179726" data-name="Rectangle 179726" width="201" height="165" rx="10" transform="translate(2556 4185)" fill="#00649e"></rect>
                                        <g id="Outline" transform="translate(2609.695 4220.695)">
                                            <g id="Outline-2" data-name="Outline" transform="translate(2 2)">
                                                <path id="Path_1613593" data-name="Path 1613593" d="M38.259,29.956A3.047,3.047,0,1,0,41.307,33,3.047,3.047,0,0,0,38.259,29.956Z" transform="translate(14.303 11.723)" fill="#fff"></path>
                                                <path id="Path_1613594" data-name="Path 1613594" d="M32.992,26.929a3.046,3.046,0,1,0,1.85-1.421A3.047,3.047,0,0,0,32.992,26.929Z" transform="translate(13.013 9.489)" fill="#fff"></path>
                                                <path id="Path_1613595" data-name="Path 1613595" d="M31.9,31.091a3.046,3.046,0,1,0-2.314.306A3.047,3.047,0,0,0,31.9,31.091Z" transform="translate(10.433 9.489)" fill="#fff"></path>
                                                <path id="Path_1613596" data-name="Path 1613596" d="M24.7,33a3.047,3.047,0,1,0,3.046-3.047A3.047,3.047,0,0,0,24.7,33Z" transform="translate(9.143 11.723)" fill="#fff"></path>
                                                <path id="Path_1613597" data-name="Path 1613597" d="M33.015,39.078a3.046,3.046,0,1,0-1.85,1.421A3.047,3.047,0,0,0,33.015,39.078Z" transform="translate(10.433 13.957)" fill="#fff"></path>
                                                <path id="Path_1613598" data-name="Path 1613598" d="M34.108,34.915a3.046,3.046,0,1,0,2.313-.3,3.047,3.047,0,0,0-2.313.3Z" transform="translate(13.013 13.957)" fill="#fff"></path>
                                                <path id="Path_1613599" data-name="Path 1613599" d="M45.994,32.573a1.741,1.741,0,1,0-1.741,1.741A1.741,1.741,0,0,0,45.994,32.573Z" transform="translate(17.886 12.153)" fill="#fff"></path>
                                                <circle id="Ellipse_50716" data-name="Ellipse 50716" cx="1.741" cy="1.741" r="1.741" transform="translate(51.311 28.408) rotate(-15.009)" fill="#fff"></circle>
                                                <path id="Path_1613600" data-name="Path 1613600" d="M27.6,23.97a1.741,1.741,0,1,0-2.378-.638,1.741,1.741,0,0,0,2.378.638Z" transform="translate(9.287 7.189)" fill="#fff"></path>
                                                <circle id="Ellipse_50717" data-name="Ellipse 50717" cx="1.741" cy="1.741" r="1.741" transform="translate(25.573 42.985)" fill="#fff"></circle>
                                                <path id="Path_1613601" data-name="Path 1613601" d="M27.6,41.177a1.74,1.74,0,1,0,.812,1.057A1.741,1.741,0,0,0,27.6,41.177Z" transform="translate(9.286 17.117)" fill="#fff"></path>
                                                <path id="Path_1613602" data-name="Path 1613602" d="M37.543,41.177a1.741,1.741,0,1,0,2.378.637A1.741,1.741,0,0,0,37.543,41.177Z" transform="translate(15.02 17.117)" fill="#fff"></path>
                                                <path id="Path_1613603" data-name="Path 1613603" d="M40.6,34.92a2.175,2.175,0,1,0,1.54.637A2.177,2.177,0,0,0,40.6,34.92Z" transform="translate(15.88 14.16)" fill="#fff"></path>
                                                <path id="Path_1613604" data-name="Path 1613604" d="M38.565,26.993a2.175,2.175,0,1,0,1.325-1.019A2.177,2.177,0,0,0,38.565,26.993Z" transform="translate(15.807 9.732)" fill="#fff"></path>
                                                <path id="Path_1613605" data-name="Path 1613605" d="M33.656,25.585a2.177,2.177,0,1,0-2.973-.8A2.177,2.177,0,0,0,33.656,25.585Z" transform="translate(11.937 7.583)" fill="#fff"></path>
                                                <circle id="Ellipse_50718" data-name="Ellipse 50718" cx="2.177" cy="2.177" r="2.177" transform="translate(30.797 36.02)" fill="#fff"></circle>
                                                <path id="Path_1613606" data-name="Path 1613606" d="M26.868,38.441a2.175,2.175,0,1,0-1.325,1.019A2.177,2.177,0,0,0,26.868,38.441Z" transform="translate(8.212 14.287)" fill="#fff"></path>
                                                <path id="Path_1613607" data-name="Path 1613607" d="M31.778,39.849a2.177,2.177,0,1,0,2.973.8A2.177,2.177,0,0,0,31.778,39.849Z" transform="translate(12.083 16.436)" fill="#fff"></path>
                                                <path id="Path_1613608" data-name="Path 1613608" d="M48.054,33.157a.871.871,0,1,0-.871-.871A.871.871,0,0,0,48.054,33.157Z" transform="translate(20.18 12.44)" fill="#fff"></path>
                                                <path id="Path_1613609" data-name="Path 1613609" d="M39.735,19.386a.871.871,0,1,0-.407-.53.871.871,0,0,0,.407.53Z" transform="translate(16.309 5.737)" fill="#fff"></path>
                                                <path id="Path_1613610" data-name="Path 1613610" d="M24.84,19.386a.869.869,0,1,0-.663.089.871.871,0,0,0,.663-.089Z" transform="translate(8.569 5.737)" fill="#fff"></path>
                                                <path id="Path_1613611" data-name="Path 1613611" d="M16.52,31.416a.871.871,0,1,0,.871.871A.871.871,0,0,0,16.52,31.416Z" transform="translate(4.7 12.44)" fill="#fff"></path>
                                                <circle id="Ellipse_50719" data-name="Ellipse 50719" cx="0.871" cy="0.871" r="0.871" transform="translate(32.103 64.213)" fill="#fff"></circle>
                                                <path id="Path_1613612" data-name="Path 1613612" d="M39.733,45.188a.869.869,0,1,0,.663-.09A.871.871,0,0,0,39.733,45.188Z" transform="translate(16.311 19.142)" fill="#fff"></path>
                                                <path id="Path_1613613" data-name="Path 1613613" d="M44.693,38.132A1.306,1.306,0,1,0,46,39.438,1.306,1.306,0,0,0,44.693,38.132Z" transform="translate(18.316 15.737)" fill="#fff"></path>
                                                <path id="Path_1613614" data-name="Path 1613614" d="M45.282,24.182a1.3,1.3,0,1,0,.612.795,1.306,1.306,0,0,0-.612-.795Z" transform="translate(18.286 8.804)" fill="#fff"></path>
                                                <path id="Path_1613615" data-name="Path 1613615" d="M33.021,19.437a1.306,1.306,0,1,0-.994.133A1.306,1.306,0,0,0,33.021,19.437Z" transform="translate(12.264 5.364)" fill="#fff"></path>
                                                <path id="Path_1613616" data-name="Path 1613616" d="M20.167,26.728a1.306,1.306,0,1,0-1.306-1.306A1.306,1.306,0,0,0,20.167,26.728Z" transform="translate(6.277 8.856)" fill="#fff"></path>
                                                <path id="Path_1613617" data-name="Path 1613617" d="M20.883,38.415a1.306,1.306,0,1,0,.61.8A1.306,1.306,0,0,0,20.883,38.415Z" transform="translate(6.308 15.79)" fill="#fff"></path>
                                                <path id="Path_1613618" data-name="Path 1613618" d="M31.839,45.423a1.306,1.306,0,1,0,.994-.133,1.306,1.306,0,0,0-.994.133Z" transform="translate(12.329 19.229)" fill="#fff"></path>
                                                <path id="Path_1613619" data-name="Path 1613619" d="M46.727,2A44.727,44.727,0,1,0,91.453,46.727,44.727,44.727,0,0,0,46.727,2Zm0,86.471A41.819,41.819,0,0,1,6.3,57.163h4.643A37.11,37.11,0,0,0,25.9,77.567a4.434,4.434,0,0,0,7.289,3.876A36.847,36.847,0,0,0,46.727,84,37.272,37.272,0,0,0,82.508,57.163h4.64A41.819,41.819,0,0,1,46.727,88.471ZM28.836,78.035a1.491,1.491,0,1,1,1.491,1.491A1.491,1.491,0,0,1,28.836,78.035ZM88.228,42.254H77.716A31.28,31.28,0,0,0,68.86,24.59,1.491,1.491,0,1,0,66.755,26.7a28.24,28.24,0,0,1,5.815,8.473l-2.606,2.608H67.6a1.491,1.491,0,0,0,0,2.982h2.982a1.491,1.491,0,0,0,1.054-.437l2.087-2.087A27.964,27.964,0,0,1,74.906,43.9a1.491,1.491,0,0,0,1.483,1.342H88.428c.016.5.037.991.037,1.491s-.021.994-.037,1.491H76.4A1.491,1.491,0,0,0,74.9,49.577a27.453,27.453,0,0,1-1.169,5.665l-2.107-2.107a1.491,1.491,0,0,0-1.048-.446H67.6a1.491,1.491,0,1,0,0,2.982h2.365l2.6,2.6A28.476,28.476,0,0,1,46.8,75.053a.414.414,0,0,1-.075,0,1.491,1.491,0,0,0-1.491,1.491A1.533,1.533,0,0,0,46.8,78.035,31.534,31.534,0,0,0,77.721,51.2H88.228c-.107,1.006-.259,2-.437,2.982H81.381A1.491,1.491,0,0,0,79.938,55.3,34.29,34.29,0,0,1,46.727,81.017,33.943,33.943,0,0,1,34.718,78.84a4.349,4.349,0,0,0,.082-.805A4.473,4.473,0,0,0,27.2,74.842,34.141,34.141,0,0,1,13.522,55.3a1.491,1.491,0,0,0-1.443-1.118H5.668c-.177-.984-.329-1.975-.437-2.982H15.746A31.247,31.247,0,0,0,24.6,68.862a1.491,1.491,0,1,0,2.108-2.108A28.577,28.577,0,0,1,20.9,58.271l2.591-2.6h2.365a1.491,1.491,0,1,0,0-2.982H22.872a1.491,1.491,0,0,0-1.054.437l-2.107,2.107a28.664,28.664,0,0,1-1.163-5.674,1.491,1.491,0,0,0-1.491-1.342H5.019c-.016-.5-.037-.991-.037-1.491s.021-.994.037-1.491H17.058a1.491,1.491,0,0,0,1.491-1.342,28,28,0,0,1,1.167-5.674l2.11,2.11a1.491,1.491,0,0,0,1.047.434h2.982a1.491,1.491,0,1,0,0-2.982H23.49l-2.608-2.609A28.191,28.191,0,0,1,46.727,18.4a1.491,1.491,0,0,0,0-2.982A31.245,31.245,0,0,0,15.736,42.254H5.225c.107-1.006.259-2,.437-2.982h6.411a1.491,1.491,0,0,0,1.443-1.118A34.165,34.165,0,0,1,57.181,14.108a4.435,4.435,0,0,0,7.247,3.28A34.422,34.422,0,0,1,79.933,38.147a1.491,1.491,0,0,0,1.442,1.126h6.411c.183.984.335,1.975.443,2.982ZM60.145,13.927a1.491,1.491,0,1,1,1.491,1.491A1.491,1.491,0,0,1,60.145,13.927ZM82.508,36.29A37.442,37.442,0,0,0,66,14.862a4.459,4.459,0,0,0-7.946-3.6A37.137,37.137,0,0,0,10.945,36.29H6.3a41.745,41.745,0,0,1,80.848,0Z" transform="translate(-2 -2)" fill="#fff"></path>
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Cardano</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Enhanced Security and Scalability with Proof-of-Stake (POS) Timestamping.</p>
                            </div>
                        </li>
                        {/* 4 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147500" data-name="Group 1147500" transform="translate(-2556 -4407)">
                                        <rect id="Rectangle_179727" data-name="Rectangle 179727" width="201" height="165" rx="10" transform="translate(2556 4407)" fill="#00649e"></rect>
                                        <g id="eos" transform="translate(2548 4430)">
                                            <path id="Path_1613620" data-name="Path 1613620" d="M108.326,12,88.643,39.085,80.4,79.123l27.926,16.991,27.926-16.991L127.84,38.916ZM84.942,77.272l6.224-30.449,14.131,42.9Zm8.243-37.346,15.14-20.86,15.14,20.86-15.14,45.758Zm18,49.8,14.131-42.9,6.224,30.449Z" transform="translate(-0.288)" fill="#fff"></path>
                                            <path id="Path_1613621" data-name="Path 1613621" d="M134.393,339.365H81.682a1.682,1.682,0,1,1,0-3.365h52.711a1.682,1.682,0,1,1,0,3.365Z" transform="translate(0 -233.157)" fill="#fff"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> EOS</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Swift and Cost-Effective Transactions.</p>
                            </div>
                        </li>
                        {/* 4 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147501" data-name="Group 1147501" transform="translate(-2556 -4628)">
                                        <rect id="Rectangle_179728" data-name="Rectangle 179728" width="201" height="165" rx="10" transform="translate(2556 4628)" fill="#00649e"></rect>
                                        <g id="stopwatch" transform="translate(2593 4663)">
                                            <g id="Group_1147492" data-name="Group 1147492" transform="translate(20)">
                                                <g id="Group_1147491" data-name="Group 1147491">
                                                    <path id="Path_1613586" data-name="Path 1613586" d="M385.972,20.019l10,8.337a3.682,3.682,0,1,0,4.716-5.655l-10-8.338a3.682,3.682,0,1,0-4.716,5.656Z" transform="translate(-317.516 -11.022)" fill="#fff"></path>
                                                    <path id="Path_1613587" data-name="Path 1613587" d="M36.729,29.211a3.667,3.667,0,0,0,2.356-.854l10-8.337a3.682,3.682,0,1,0-4.716-5.656l-10,8.337a3.682,3.682,0,0,0,2.36,6.51Z" transform="translate(-30.643 -11.023)" fill="#fff"></path>
                                                    <path id="Path_1613588" data-name="Path 1613588" d="M94.17,20.09A43.12,43.12,0,0,0,67.13,7.52V3.682a3.682,3.682,0,1,0-7.364,0V7.52a43.448,43.448,0,0,0-27.04,74.014A43.453,43.453,0,0,0,89.2,85.81a3.682,3.682,0,1,0-4.369-5.928,36.034,36.034,0,1,1,10.255-11.7,3.682,3.682,0,1,0,6.451,3.551A43.47,43.47,0,0,0,94.17,20.09Z" transform="translate(-20)" fill="#fff"></path>
                                                    <path id="Path_1613589" data-name="Path 1613589" d="M241.3,151.967a3.682,3.682,0,0,0-5.178.546l-11.609,14.346a7.371,7.371,0,1,0,5.723,4.634l11.611-14.347A3.682,3.682,0,0,0,241.3,151.967Z" transform="translate(-179.916 -123.321)" fill="#fff"></path>
                                                </g>
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Chronos</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Proficient in Accurate and Reliable Geolocation</p>
                            </div>
                        </li>
                        {/* 5 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147502" data-name="Group 1147502" transform="translate(-2556 -4848)">
                                        <rect id="Rectangle_179729" data-name="Rectangle 179729" width="201" height="165" rx="10" transform="translate(2556 4848)" fill="#00649e"></rect>
                                        <g id="ethereum_2_" data-name="ethereum (2)" transform="translate(2609 4883)">
                                            <path id="Path_1613563" data-name="Path 1613563" d="M47.916,0A47.916,47.916,0,1,0,95.831,47.916,47.916,47.916,0,0,0,47.916,0Zm0,92.637A44.721,44.721,0,1,1,92.637,47.916,44.721,44.721,0,0,1,47.916,92.637Z" fill="#fff"></path>
                                            <path id="Path_1613564" data-name="Path 1613564" d="M58.227,31.922l-19.649,8.39-19.6-8.39a2.425,2.425,0,0,0-2.875,3.718L36.036,61.258a3.255,3.255,0,0,0,5.137,0L61.1,35.64a2.425,2.425,0,0,0-2.875-3.718Zm-37.765,4.11,16.545,7.09V57.3ZM40.2,57.19V43.122l16.532-7.085Z" transform="translate(9.312 18.943)" fill="#fff"></path>
                                            <path id="Path_1613565" data-name="Path 1613565" d="M61.743,36.408,41.38,10.227a3.338,3.338,0,0,0-5.111,0L15.907,36.408a3.234,3.234,0,0,0,1.278,4.962L37.547,50.1a3.234,3.234,0,0,0,2.555,0l20.363-8.727a3.234,3.234,0,0,0,1.278-4.962ZM37.228,46.48l-16.921-7.3,16.921-6.049Zm3.194-13.348L57.408,39.2l-16.986,7.27Zm0-3.391V14.2L57.138,35.717ZM37.228,14.281V29.742L20.494,35.723Z" transform="translate(9.091 5.397)" fill="#fff"></path>
                                            <path id="Path_1613566" data-name="Path 1613566" d="M28.725,7.319a38.925,38.925,0,0,1,6.133,0h.129a1.6,1.6,0,0,0,.126-3.194,42.326,42.326,0,0,0-6.644,0,1.6,1.6,0,0,0,.256,3.185Z" transform="translate(16.124 2.385)" fill="#fff"></path>
                                            <path id="Path_1613567" data-name="Path 1613567" d="M16.408,12.807a1.6,1.6,0,0,0,.9-.281c.847-.583,1.719-1.136,2.6-1.639s1.8-.993,2.715-1.429A1.6,1.6,0,1,0,21.25,6.573c-.99.471-1.98.992-2.94,1.546S16.416,9.264,15.5,9.894a1.6,1.6,0,0,0,.909,2.913Z" transform="translate(8.842 3.833)" fill="#fff"></path>
                                            <path id="Path_1613568" data-name="Path 1613568" d="M9.894,15.5c-.631.917-1.228,1.864-1.774,2.811S7.044,20.26,6.573,21.25a1.6,1.6,0,1,0,2.878,1.378c.436-.915.917-1.829,1.429-2.715s1.056-1.747,1.639-2.594A1.6,1.6,0,0,0,9.894,15.5Z" transform="translate(3.832 8.844)" fill="#fff"></path>
                                            <path id="Path_1613569" data-name="Path 1613569" d="M5.851,27a1.6,1.6,0,0,0-1.72,1.465C4.043,29.557,4,30.675,4,31.794s.043,2.236.131,3.322a1.6,1.6,0,0,0,1.6,1.469h.129a1.6,1.6,0,0,0,1.465-1.72c-.088-1.011-.128-2.043-.128-3.071s.04-2.06.121-3.067A1.6,1.6,0,0,0,5.851,27Z" transform="translate(2.389 16.122)" fill="#fff"></path>
                                            <path id="Path_1613570" data-name="Path 1613570" d="M10.887,43.356c-.513-.888-.993-1.8-1.429-2.715a1.6,1.6,0,1,0-2.885,1.372c.471.99.992,1.98,1.546,2.94s1.145,1.894,1.774,2.811a1.6,1.6,0,0,0,2.632-1.813C11.943,45.113,11.39,44.233,10.887,43.356Z" transform="translate(3.833 23.726)" fill="#fff"></path>
                                            <path id="Path_1613571" data-name="Path 1613571" d="M22.621,52.935c-.915-.436-1.829-.917-2.715-1.437s-1.747-1.056-2.594-1.639A1.6,1.6,0,1,0,15.5,52.491c.917.639,1.864,1.228,2.811,1.774s1.952,1.075,2.942,1.546a1.6,1.6,0,1,0,1.372-2.885Z" transform="translate(8.843 29.606)" fill="#fff"></path>
                                            <path id="Path_1613572" data-name="Path 1613572" d="M34.858,53.926a38.924,38.924,0,0,1-6.133,0,1.6,1.6,0,1,0-.256,3.185c1.086.088,2.2.131,3.322.131s2.236-.043,3.322-.131a1.6,1.6,0,1,0-.256-3.185Z" transform="translate(16.124 32.201)" fill="#fff"></path>
                                            <path id="Path_1613573" data-name="Path 1613573" d="M45.951,49.86c-.847.583-1.719,1.136-2.6,1.639s-1.8.993-2.715,1.437a1.6,1.6,0,1,0,1.372,2.885c.99-.479,1.98-.992,2.94-1.546s1.9-1.144,2.813-1.774a1.6,1.6,0,0,0-1.813-2.632Z" transform="translate(23.726 29.612)" fill="#fff"></path>
                                            <path id="Path_1613574" data-name="Path 1613574" d="M55.064,39.883a1.6,1.6,0,0,0-2.129.757c-.436.915-.917,1.829-1.437,2.715s-1.056,1.747-1.639,2.594a1.6,1.6,0,1,0,2.632,1.813c.639-.917,1.228-1.864,1.774-2.811S55.34,43,55.811,42.009A1.6,1.6,0,0,0,55.064,39.883Z" transform="translate(29.606 23.725)" fill="#fff"></path>
                                            <path id="Path_1613575" data-name="Path 1613575" d="M55.391,36.586h.129a1.6,1.6,0,0,0,1.6-1.469c.081-1.086.125-2.2.125-3.322s-.043-2.236-.131-3.322A1.58,1.58,0,0,0,55.391,27a1.6,1.6,0,0,0-1.465,1.72c.081,1.006.121,2.038.121,3.067s-.04,2.06-.121,3.067a1.6,1.6,0,0,0,1.465,1.73Z" transform="translate(32.2 16.122)" fill="#fff"></path>
                                            <path id="Path_1613576" data-name="Path 1613576" d="M49.863,17.314c.583.847,1.136,1.719,1.639,2.6s.993,1.8,1.437,2.715a1.6,1.6,0,0,0,1.437.91,1.613,1.613,0,0,0,.685-.16,1.6,1.6,0,0,0,.755-2.129c-.479-.99-.992-1.981-1.546-2.94s-1.144-1.9-1.774-2.813a1.6,1.6,0,1,0-2.632,1.813Z" transform="translate(29.61 8.839)" fill="#fff"></path>
                                            <path id="Path_1613577" data-name="Path 1613577" d="M44.966,8.125c-.958-.554-1.952-1.075-2.942-1.546a1.6,1.6,0,1,0-1.37,2.885c.915.436,1.829.917,2.715,1.429s1.747,1.056,2.594,1.639A1.6,1.6,0,1,0,47.777,9.9C46.86,9.27,45.913,8.671,44.966,8.125Z" transform="translate(23.713 3.827)" fill="#fff"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Telos EVM</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Robust and Scalable Platform for Web 3.0.</p>
                            </div>
                        </li>
                        {/* 6 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147503" data-name="Group 1147503" transform="translate(-2556 -5069)">
                                        <rect id="Rectangle_179730" data-name="Rectangle 179730" width="201" height="165" rx="10" transform="translate(2556 5069)" fill="#00649e"></rect>
                                        <g id="avalanche" transform="translate(2594.302 5093.104)">
                                            <path id="Path_1613623" data-name="Path 1613623" d="M43.77,101.077H19.785A5.085,5.085,0,0,1,15.352,93.5L57.643,18.481a5.085,5.085,0,0,1,8.855,0L79.173,40.854a5.085,5.085,0,0,1,0,5.095l-31,52.624a5.075,5.075,0,0,1-4.4,2.5Z" transform="translate(0 0)" fill="none" stroke="#fff" stroke-width="3"></path>
                                            <path id="Path_1613624" data-name="Path 1613624" d="M73.452,95.576,87.7,70.161a5.095,5.095,0,0,1,8.865,0l14.391,25.405a5.095,5.095,0,0,1-4.423,7.608H77.894a5.095,5.095,0,0,1-4.442-7.6Z" transform="translate(-2.358 -2.097)" fill="none" stroke="#fff" stroke-width="3"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Avalanche</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Lightning-Fast Transactions Empowered by the Consensus Protocol.</p>
                            </div>
                        </li>
                        {/* 7 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147504" data-name="Group 1147504" transform="translate(-2556 -5290)">
                                        <rect id="Rectangle_179732" data-name="Rectangle 179732" width="201" height="165" rx="10" transform="translate(2556 5290)" fill="#00649e"></rect>
                                        <g id="Group_1147493" data-name="Group 1147493" transform="translate(18310 -586)">
                                            <path id="Path_1613590" data-name="Path 1613590" d="M92.377,40.254s-2.848-9.291-11.811-.374c-8.964,8.964-41.5,75.818-41.131,82.635s7.143,8.216,11.111,3.921,10.038-22.876,29.692-32.213c19.655-9.291,40.43-11.111,40.43-11.111s1.074-3.595-16.433-1.774a165.976,165.976,0,0,0-33.614,7.516S85.654,54.494,88.876,50.2s3.595-5.742,3.595-5.742v-4.2Z" transform="translate(-15737.432 5876.795)" fill="none" stroke="#fff" stroke-width="2" fill-rule="evenodd"></path>
                                            <path id="Path_1613591" data-name="Path 1613591" d="M135.364,38.853s7.143-10.038,10.738-.7c3.6,9.291,7.143,32.914,17.881,59.759s17.881,29.319,17.881,29.319-16.433,3.221-24.323-7.517-20.4-68.675-20.4-68.675Z" transform="translate(-15791.156 5877.823)" fill="none" stroke="#fff" stroke-width="2" fill-rule="evenodd"></path>
                                            <path id="Path_1613592" data-name="Path 1613592" d="M72.758,193.933s9.664-11.811,18.254-17.881a83.189,83.189,0,0,1,17.507-9.29s-6.816-1.074-19.655,6.069-15.733,14.66-15.733,14.66Z" transform="translate(-15756.096 5803.604)" fill="none" stroke="#fff" stroke-width="2" fill-rule="evenodd"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Aurora</h3>
                                <p className='font-normal sm:text-base md:text-lg'>Top-notch Encryption with Isolated Networking</p>
                            </div>
                        </li>
                        {/* 8 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147505" data-name="Group 1147505" transform="translate(-2556 -5522)">
                                        <rect id="Rectangle_179731" data-name="Rectangle 179731" width="201" height="165" rx="10" transform="translate(2556 5522)" fill="#00649e"></rect>
                                        <g id="XinFin" transform="translate(2609 5557)">
                                            <g id="Group_1147490" data-name="Group 1147490" transform="translate(0 0)">
                                                <path id="Path_1613578" data-name="Path 1613578" d="M270.538,46.931c-16.055-60.968-89.634-44.474-94.673,0,10.209,5.744,12.526,7.095,12.526,7.095s-3.946,2.522-12.561,7.994c10.952,58.612,90.341,47.348,94.692-.071C262.51,56.927,257.784,54,257.784,54S268.587,47.962,270.538,46.931Zm-39.9,26.688-8.4-14.444-8.552,14.444-6.452-.442L219.382,52.69,208.431,35.005l6.6-.59,7.8,13.117,7.8-12.527,6.151.147-10.2,17.391,11.253,20.928Z" transform="translate(-175.83 -7.151)" fill="none" stroke="#fff" stroke-width="3"></path>
                                            </g>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> XinFin</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Ideal for Tokenization and Digitization</p>
                            </div>
                        </li>
                        {/* 10 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147506" data-name="Group 1147506" transform="translate(-2556 -5743)">
                                        <rect id="Rectangle_179739" data-name="Rectangle 179739" width="201" height="165" rx="10" transform="translate(2556 5743)" fill="#00649e"></rect>
                                        <g id="XMLID_600_" transform="translate(2608 5784.5)">
                                            <path id="XMLID_601_" d="M18.867,30.2a4.167,4.167,0,1,0,4.167,4.167A4.258,4.258,0,0,0,18.867,30.2Z" transform="translate(6.687 6.687)" fill="none" stroke="#fff" stroke-width="2"></path>
                                            <path id="XMLID_705_" d="M13.626,21.9A19.46,19.46,0,1,0,40.412,48.686,41.475,41.475,0,0,0,13.626,21.9ZM23.894,45.561a7.242,7.242,0,0,1-7.143-7.143,7.144,7.144,0,0,1,7.143-7.143,7.051,7.051,0,0,1,7.143,7.143A7.242,7.242,0,0,1,23.894,45.561Z" transform="translate(1.659 2.636)" fill="none" stroke="#fff" stroke-width="2"></path>
                                            <path id="XMLID_707_" d="M49.867,30.2a4.167,4.167,0,1,0,4.167,4.167A4.258,4.258,0,0,0,49.867,30.2Z" transform="translate(21.817 6.687)" fill="none" stroke="#fff" stroke-width="2"></path>
                                            <path id="XMLID_710_" d="M64.186,21.9A41.8,41.8,0,0,0,37.4,48.686a19.115,19.115,0,0,0,16.518,9.226A19.46,19.46,0,0,0,64.186,21.9ZM53.918,45.561a7.242,7.242,0,0,1-7.143-7.143,7.143,7.143,0,1,1,14.286,0A7.242,7.242,0,0,1,53.918,45.561Z" transform="translate(17.766 2.636)" fill="none" stroke="#fff" stroke-width="2"></path>
                                            <path id="XMLID_713_" d="M94.749,16.5A47.568,47.568,0,0,0,48.619,52.363,47.568,47.568,0,0,0,2.488,16.5,1.6,1.6,0,0,0,1,17.988a1.406,1.406,0,0,0,1.488,1.488A44.774,44.774,0,0,1,47.131,64.119a1.488,1.488,0,0,0,2.976,0A44.774,44.774,0,0,1,94.749,19.476a1.488,1.488,0,0,0,0-2.976Z" transform="translate(0 0)" fill="none" stroke="#fff" stroke-width="2"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> xDai/Gnosis</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Offers a Stable, Fast, and Affordable Transaction Network.</p>
                            </div>
                        </li>
                        {/* 11 */}
                        <li className='flex flex-row gap-[20px] pb-[30px] mt-6' style={{ borderBottom: "1px solid #707070" }}>
                            <figure>
                                <svg xmlns="http://www.w3.org/2000/svg" width="201" height="165" viewBox="0 0 201 165">
                                    <g id="Group_1147507" data-name="Group 1147507" transform="translate(-2556 -5963)">
                                        <rect id="Rectangle_179740" data-name="Rectangle 179740" width="201" height="165" rx="10" transform="translate(2556 5963)" fill="#00649e"></rect>
                                        <g id="fantom" transform="translate(2549 5987)">
                                            <path id="Path_1613584" data-name="Path 1613584" d="M119.34,40.551l14.9-8.689V49.24Zm14.9,37.24L114.375,89.377,94.513,77.791V57.516L114.375,69.1l19.861-11.586ZM94.513,31.861l14.9,8.689-14.9,8.689Zm22.344,12.827,14.9,8.689-14.9,8.689Zm-4.965,17.379L97,53.378l14.9-8.689Zm19.861-34.344-17.379,9.931L97,27.723l17.379-10.344ZM89.548,26.068v54.2l24.827,14.069L139.2,80.274V26.068L114.375,12Z" transform="translate(-6.927 0)" fill="#fff" fill-rule="evenodd"></path>
                                            <path id="Path_1613585" data-name="Path 1613585" d="M133.248,339.294h-51.6a1.647,1.647,0,0,1,0-3.294h51.6a1.647,1.647,0,0,1,0,3.294Z" transform="translate(0 -235.071)" fill="#fff"></path>
                                        </g>
                                    </g>
                                </svg>
                            </figure>
                            <div className="flex flex-column justify-center">
                                <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Fantom</h3>
                                <p className='font-normal sm:text-base md:text-lg'> Rapid Transactions with Minimal Network Fees.</p>
                            </div>
                        </li>
                    </ul>

                    {/* Swiper */}
                    <div className='sm:block tablet:hidden'>
                        <Swiper
                            spaceBetween={30}
                            loop={true}
                            autoplay={{
                                delay: 5000,
                                disableOnInteraction: false,
                            }}

                            pagination={{
                                clickable: true,
                            }}
                            modules={[Autoplay]}
                            className="p-0"
                            breakpoints={{
                                350: { slidesPerView: 1 },
                                760: { slidesPerView: 2 },
                                960: { slidesPerView: 3 }
                            }}
                        >

                            <SwiperSlide className='min-h-[220px] rounded-xl cursor-grab active:cursor-grabbing border'>
                                <li className='flex flex-col items-center gap-y-4 text-center'>
                                    <figure>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="230" height="80" viewBox="0 0 201 165">
                                            <g id="Group_1147497" data-name="Group 1147497" transform="translate(-3520 -3694)">
                                                <rect id="Rectangle_179702" data-name="Rectangle 179702" width="201" height="165" rx="10" transform="translate(3520 3694)" fill="#00649e"></rect>
                                                <g id="Group_1147482" data-name="Group 1147482" transform="translate(2503.999 -2441.264)">
                                                    <g id="Layer_1" transform="translate(1077.001 6179.264)">
                                                        <path id="Path_1613558" data-name="Path 1613558" d="M73.8,57.525,70.783,23.061A10.1,10.1,0,1,0,58.28,9.489H27.93a10.109,10.109,0,1,0-12.5,13.573L12.412,57.525A11.2,11.2,0,1,0,25.909,71.3H60.3A11.2,11.2,0,1,0,73.8,57.525ZM60.307,65.434H25.9a11.2,11.2,0,0,0-7.611-7.767L21.3,23.24a10.109,10.109,0,0,0,7.285-7.881H57.62a10.11,10.11,0,0,0,7.287,7.882l3.011,34.426A11.2,11.2,0,0,0,60.307,65.434ZM67.557,9.263A4.252,4.252,0,1,1,63.3,13.516a4.258,4.258,0,0,1,4.252-4.254Zm-48.9,0A4.252,4.252,0,1,1,14.4,13.516a4.258,4.258,0,0,1,4.251-4.254Zm-3.53,64.469a5.353,5.353,0,1,1,5.351-5.351,5.359,5.359,0,0,1-5.351,5.351Zm55.965,0a5.353,5.353,0,1,1,5.351-5.351A5.359,5.359,0,0,1,71.088,73.732Z" transform="translate(-3.9 -3.393)" fill="#fff"></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </svg>
                                    </figure>
                                    <div className="flex flex-column gap-y-3 justify-center">
                                        <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'>Polygon</h3>
                                        <p className='font-normal text-sm'>Simplifying Interoperable Networks to Minimize Network Fees.</p>
                                    </div>
                                </li>
                            </SwiperSlide >

                            <SwiperSlide className='min-h-[220px] rounded-xl cursor-grab active:cursor-grabbing border'>
                                <li className='flex flex-col items-center gap-y-4 text-center'>
                                    <figure>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="230" height="80" viewBox="0 0 201 165">
                                            <g id="Group_1147498" data-name="Group 1147498" transform="translate(-2556 -3962)">
                                                <rect id="Rectangle_179725" data-name="Rectangle 179725" width="201" height="165" rx="10" transform="translate(2556 3962)" fill="#00649e"></rect>
                                                <g id="Layer_36" data-name="Layer 36" transform="translate(2609 3996)">
                                                    <path id="Path_1613579" data-name="Path 1613579" d="M47.949,95.492C22.572,95.492,2,74.563,2,48.746S22.572,2,47.949,2,93.9,22.929,93.9,48.746C93.87,74.551,73.315,95.463,47.949,95.492Zm0-90.376c-23.685,0-42.886,19.534-42.886,43.63s19.2,43.63,42.886,43.63,42.886-19.534,42.886-43.63c-.027-24.085-19.212-43.6-42.886-43.63Z" fill="#fff"></path>
                                                    <path id="Path_1613580" data-name="Path 1613580" d="M45.459,86.511C23.666,86.511,6,68.488,6,46.255S23.666,6,45.459,6,84.918,24.023,84.918,46.255c-.025,22.222-17.677,40.23-39.459,40.255Zm0-77.414C25.343,9.1,9.035,25.733,9.035,46.255S25.343,83.414,45.459,83.414,81.882,66.778,81.882,46.255C81.859,25.743,65.565,9.12,45.459,9.1Z" transform="translate(2.491 2.491)" fill="#fff"></path>
                                                    <path id="Path_1613581" data-name="Path 1613581" d="M55.944,49.981H18.622a1.623,1.623,0,0,1-1.246-2.661l8.113-9.736A1.623,1.623,0,0,1,26.736,37H64.057A1.623,1.623,0,0,1,65.3,39.661L57.191,49.4A1.623,1.623,0,0,1,55.944,49.981ZM22.087,46.736h33.1l5.41-6.491H27.5Z" transform="translate(6.61 19.19)" fill="#fff"></path>
                                                    <path id="Path_1613582" data-name="Path 1613582" d="M64.057,40.981H26.736A1.623,1.623,0,0,1,25.49,40.4l-8.113-9.736A1.623,1.623,0,0,1,18.622,28H55.944a1.623,1.623,0,0,1,1.248.584L65.3,38.32a1.623,1.623,0,0,1-1.248,2.661ZM27.5,37.736H60.6l-5.41-6.491h-33.1Z" transform="translate(6.61 14.255)" fill="#fff"></path>
                                                    <path id="Path_1613583" data-name="Path 1613583" d="M55.944,31.981H18.622a1.623,1.623,0,0,1-1.246-2.661l8.113-9.736A1.623,1.623,0,0,1,26.736,19H64.057A1.623,1.623,0,0,1,65.3,21.661L57.191,31.4A1.623,1.623,0,0,1,55.944,31.981ZM22.087,28.736h33.1l5.41-6.491H27.5Z" transform="translate(6.61 9.321)" fill="#fff"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </figure>
                                    <div className="flex flex-column justify-center gap-y-3 ">
                                        <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Solana</h3>
                                        <p className='font-normal text-sm'>Streamlined Handling of Thousands of Transactions with Proof-of-History (POH) System.</p>
                                    </div>
                                </li>
                            </SwiperSlide >

                            <SwiperSlide className='min-h-[220px] rounded-xl cursor-grab active:cursor-grabbing border'>
                                <li className='flex flex-col items-center gap-y-4 text-center'>
                                    <figure>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="230" height="80" viewBox="0 0 201 165">
                                            <g id="Group_1147499" data-name="Group 1147499" transform="translate(-2556 -4185)">
                                                <rect id="Rectangle_179726" data-name="Rectangle 179726" width="201" height="165" rx="10" transform="translate(2556 4185)" fill="#00649e"></rect>
                                                <g id="Outline" transform="translate(2609.695 4220.695)">
                                                    <g id="Outline-2" data-name="Outline" transform="translate(2 2)">
                                                        <path id="Path_1613593" data-name="Path 1613593" d="M38.259,29.956A3.047,3.047,0,1,0,41.307,33,3.047,3.047,0,0,0,38.259,29.956Z" transform="translate(14.303 11.723)" fill="#fff"></path>
                                                        <path id="Path_1613594" data-name="Path 1613594" d="M32.992,26.929a3.046,3.046,0,1,0,1.85-1.421A3.047,3.047,0,0,0,32.992,26.929Z" transform="translate(13.013 9.489)" fill="#fff"></path>
                                                        <path id="Path_1613595" data-name="Path 1613595" d="M31.9,31.091a3.046,3.046,0,1,0-2.314.306A3.047,3.047,0,0,0,31.9,31.091Z" transform="translate(10.433 9.489)" fill="#fff"></path>
                                                        <path id="Path_1613596" data-name="Path 1613596" d="M24.7,33a3.047,3.047,0,1,0,3.046-3.047A3.047,3.047,0,0,0,24.7,33Z" transform="translate(9.143 11.723)" fill="#fff"></path>
                                                        <path id="Path_1613597" data-name="Path 1613597" d="M33.015,39.078a3.046,3.046,0,1,0-1.85,1.421A3.047,3.047,0,0,0,33.015,39.078Z" transform="translate(10.433 13.957)" fill="#fff"></path>
                                                        <path id="Path_1613598" data-name="Path 1613598" d="M34.108,34.915a3.046,3.046,0,1,0,2.313-.3,3.047,3.047,0,0,0-2.313.3Z" transform="translate(13.013 13.957)" fill="#fff"></path>
                                                        <path id="Path_1613599" data-name="Path 1613599" d="M45.994,32.573a1.741,1.741,0,1,0-1.741,1.741A1.741,1.741,0,0,0,45.994,32.573Z" transform="translate(17.886 12.153)" fill="#fff"></path>
                                                        <circle id="Ellipse_50716" data-name="Ellipse 50716" cx="1.741" cy="1.741" r="1.741" transform="translate(51.311 28.408) rotate(-15.009)" fill="#fff"></circle>
                                                        <path id="Path_1613600" data-name="Path 1613600" d="M27.6,23.97a1.741,1.741,0,1,0-2.378-.638,1.741,1.741,0,0,0,2.378.638Z" transform="translate(9.287 7.189)" fill="#fff"></path>
                                                        <circle id="Ellipse_50717" data-name="Ellipse 50717" cx="1.741" cy="1.741" r="1.741" transform="translate(25.573 42.985)" fill="#fff"></circle>
                                                        <path id="Path_1613601" data-name="Path 1613601" d="M27.6,41.177a1.74,1.74,0,1,0,.812,1.057A1.741,1.741,0,0,0,27.6,41.177Z" transform="translate(9.286 17.117)" fill="#fff"></path>
                                                        <path id="Path_1613602" data-name="Path 1613602" d="M37.543,41.177a1.741,1.741,0,1,0,2.378.637A1.741,1.741,0,0,0,37.543,41.177Z" transform="translate(15.02 17.117)" fill="#fff"></path>
                                                        <path id="Path_1613603" data-name="Path 1613603" d="M40.6,34.92a2.175,2.175,0,1,0,1.54.637A2.177,2.177,0,0,0,40.6,34.92Z" transform="translate(15.88 14.16)" fill="#fff"></path>
                                                        <path id="Path_1613604" data-name="Path 1613604" d="M38.565,26.993a2.175,2.175,0,1,0,1.325-1.019A2.177,2.177,0,0,0,38.565,26.993Z" transform="translate(15.807 9.732)" fill="#fff"></path>
                                                        <path id="Path_1613605" data-name="Path 1613605" d="M33.656,25.585a2.177,2.177,0,1,0-2.973-.8A2.177,2.177,0,0,0,33.656,25.585Z" transform="translate(11.937 7.583)" fill="#fff"></path>
                                                        <circle id="Ellipse_50718" data-name="Ellipse 50718" cx="2.177" cy="2.177" r="2.177" transform="translate(30.797 36.02)" fill="#fff"></circle>
                                                        <path id="Path_1613606" data-name="Path 1613606" d="M26.868,38.441a2.175,2.175,0,1,0-1.325,1.019A2.177,2.177,0,0,0,26.868,38.441Z" transform="translate(8.212 14.287)" fill="#fff"></path>
                                                        <path id="Path_1613607" data-name="Path 1613607" d="M31.778,39.849a2.177,2.177,0,1,0,2.973.8A2.177,2.177,0,0,0,31.778,39.849Z" transform="translate(12.083 16.436)" fill="#fff"></path>
                                                        <path id="Path_1613608" data-name="Path 1613608" d="M48.054,33.157a.871.871,0,1,0-.871-.871A.871.871,0,0,0,48.054,33.157Z" transform="translate(20.18 12.44)" fill="#fff"></path>
                                                        <path id="Path_1613609" data-name="Path 1613609" d="M39.735,19.386a.871.871,0,1,0-.407-.53.871.871,0,0,0,.407.53Z" transform="translate(16.309 5.737)" fill="#fff"></path>
                                                        <path id="Path_1613610" data-name="Path 1613610" d="M24.84,19.386a.869.869,0,1,0-.663.089.871.871,0,0,0,.663-.089Z" transform="translate(8.569 5.737)" fill="#fff"></path>
                                                        <path id="Path_1613611" data-name="Path 1613611" d="M16.52,31.416a.871.871,0,1,0,.871.871A.871.871,0,0,0,16.52,31.416Z" transform="translate(4.7 12.44)" fill="#fff"></path>
                                                        <circle id="Ellipse_50719" data-name="Ellipse 50719" cx="0.871" cy="0.871" r="0.871" transform="translate(32.103 64.213)" fill="#fff"></circle>
                                                        <path id="Path_1613612" data-name="Path 1613612" d="M39.733,45.188a.869.869,0,1,0,.663-.09A.871.871,0,0,0,39.733,45.188Z" transform="translate(16.311 19.142)" fill="#fff"></path>
                                                        <path id="Path_1613613" data-name="Path 1613613" d="M44.693,38.132A1.306,1.306,0,1,0,46,39.438,1.306,1.306,0,0,0,44.693,38.132Z" transform="translate(18.316 15.737)" fill="#fff"></path>
                                                        <path id="Path_1613614" data-name="Path 1613614" d="M45.282,24.182a1.3,1.3,0,1,0,.612.795,1.306,1.306,0,0,0-.612-.795Z" transform="translate(18.286 8.804)" fill="#fff"></path>
                                                        <path id="Path_1613615" data-name="Path 1613615" d="M33.021,19.437a1.306,1.306,0,1,0-.994.133A1.306,1.306,0,0,0,33.021,19.437Z" transform="translate(12.264 5.364)" fill="#fff"></path>
                                                        <path id="Path_1613616" data-name="Path 1613616" d="M20.167,26.728a1.306,1.306,0,1,0-1.306-1.306A1.306,1.306,0,0,0,20.167,26.728Z" transform="translate(6.277 8.856)" fill="#fff"></path>
                                                        <path id="Path_1613617" data-name="Path 1613617" d="M20.883,38.415a1.306,1.306,0,1,0,.61.8A1.306,1.306,0,0,0,20.883,38.415Z" transform="translate(6.308 15.79)" fill="#fff"></path>
                                                        <path id="Path_1613618" data-name="Path 1613618" d="M31.839,45.423a1.306,1.306,0,1,0,.994-.133,1.306,1.306,0,0,0-.994.133Z" transform="translate(12.329 19.229)" fill="#fff"></path>
                                                        <path id="Path_1613619" data-name="Path 1613619" d="M46.727,2A44.727,44.727,0,1,0,91.453,46.727,44.727,44.727,0,0,0,46.727,2Zm0,86.471A41.819,41.819,0,0,1,6.3,57.163h4.643A37.11,37.11,0,0,0,25.9,77.567a4.434,4.434,0,0,0,7.289,3.876A36.847,36.847,0,0,0,46.727,84,37.272,37.272,0,0,0,82.508,57.163h4.64A41.819,41.819,0,0,1,46.727,88.471ZM28.836,78.035a1.491,1.491,0,1,1,1.491,1.491A1.491,1.491,0,0,1,28.836,78.035ZM88.228,42.254H77.716A31.28,31.28,0,0,0,68.86,24.59,1.491,1.491,0,1,0,66.755,26.7a28.24,28.24,0,0,1,5.815,8.473l-2.606,2.608H67.6a1.491,1.491,0,0,0,0,2.982h2.982a1.491,1.491,0,0,0,1.054-.437l2.087-2.087A27.964,27.964,0,0,1,74.906,43.9a1.491,1.491,0,0,0,1.483,1.342H88.428c.016.5.037.991.037,1.491s-.021.994-.037,1.491H76.4A1.491,1.491,0,0,0,74.9,49.577a27.453,27.453,0,0,1-1.169,5.665l-2.107-2.107a1.491,1.491,0,0,0-1.048-.446H67.6a1.491,1.491,0,1,0,0,2.982h2.365l2.6,2.6A28.476,28.476,0,0,1,46.8,75.053a.414.414,0,0,1-.075,0,1.491,1.491,0,0,0-1.491,1.491A1.533,1.533,0,0,0,46.8,78.035,31.534,31.534,0,0,0,77.721,51.2H88.228c-.107,1.006-.259,2-.437,2.982H81.381A1.491,1.491,0,0,0,79.938,55.3,34.29,34.29,0,0,1,46.727,81.017,33.943,33.943,0,0,1,34.718,78.84a4.349,4.349,0,0,0,.082-.805A4.473,4.473,0,0,0,27.2,74.842,34.141,34.141,0,0,1,13.522,55.3a1.491,1.491,0,0,0-1.443-1.118H5.668c-.177-.984-.329-1.975-.437-2.982H15.746A31.247,31.247,0,0,0,24.6,68.862a1.491,1.491,0,1,0,2.108-2.108A28.577,28.577,0,0,1,20.9,58.271l2.591-2.6h2.365a1.491,1.491,0,1,0,0-2.982H22.872a1.491,1.491,0,0,0-1.054.437l-2.107,2.107a28.664,28.664,0,0,1-1.163-5.674,1.491,1.491,0,0,0-1.491-1.342H5.019c-.016-.5-.037-.991-.037-1.491s.021-.994.037-1.491H17.058a1.491,1.491,0,0,0,1.491-1.342,28,28,0,0,1,1.167-5.674l2.11,2.11a1.491,1.491,0,0,0,1.047.434h2.982a1.491,1.491,0,1,0,0-2.982H23.49l-2.608-2.609A28.191,28.191,0,0,1,46.727,18.4a1.491,1.491,0,0,0,0-2.982A31.245,31.245,0,0,0,15.736,42.254H5.225c.107-1.006.259-2,.437-2.982h6.411a1.491,1.491,0,0,0,1.443-1.118A34.165,34.165,0,0,1,57.181,14.108a4.435,4.435,0,0,0,7.247,3.28A34.422,34.422,0,0,1,79.933,38.147a1.491,1.491,0,0,0,1.442,1.126h6.411c.183.984.335,1.975.443,2.982ZM60.145,13.927a1.491,1.491,0,1,1,1.491,1.491A1.491,1.491,0,0,1,60.145,13.927ZM82.508,36.29A37.442,37.442,0,0,0,66,14.862a4.459,4.459,0,0,0-7.946-3.6A37.137,37.137,0,0,0,10.945,36.29H6.3a41.745,41.745,0,0,1,80.848,0Z" transform="translate(-2 -2)" fill="#fff"></path>
                                                    </g>
                                                </g>
                                            </g>
                                        </svg>
                                    </figure>
                                    <div className="flex flex-column justify-center gap-y-3 ">
                                        <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Cardano</h3>
                                        <p className='font-normal text-sm'>Enhanced Security and Scalability with Proof-of-Stake (POS) Timestamping.</p>
                                    </div>
                                </li>
                            </SwiperSlide >

                            <SwiperSlide className='min-h-[220px] rounded-xl cursor-grab active:cursor-grabbing border'>
                                <li className='flex flex-col items-center gap-y-4 text-center'>
                                    <figure>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="230" height="80" viewBox="0 0 201 165">
                                            <g id="Group_1147500" data-name="Group 1147500" transform="translate(-2556 -4407)">
                                                <rect id="Rectangle_179727" data-name="Rectangle 179727" width="201" height="165" rx="10" transform="translate(2556 4407)" fill="#00649e"></rect>
                                                <g id="eos" transform="translate(2548 4430)">
                                                    <path id="Path_1613620" data-name="Path 1613620" d="M108.326,12,88.643,39.085,80.4,79.123l27.926,16.991,27.926-16.991L127.84,38.916ZM84.942,77.272l6.224-30.449,14.131,42.9Zm8.243-37.346,15.14-20.86,15.14,20.86-15.14,45.758Zm18,49.8,14.131-42.9,6.224,30.449Z" transform="translate(-0.288)" fill="#fff"></path>
                                                    <path id="Path_1613621" data-name="Path 1613621" d="M134.393,339.365H81.682a1.682,1.682,0,1,1,0-3.365h52.711a1.682,1.682,0,1,1,0,3.365Z" transform="translate(0 -233.157)" fill="#fff"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </figure>
                                    <div className="flex flex-column justify-center gap-y-3 ">
                                        <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> EOS</h3>
                                        <p className='font-normal text-sm'>Swift and Cost-Effective Transactions.</p>
                                    </div>
                                </li>
                            </SwiperSlide >

                            <SwiperSlide className='min-h-[220px] rounded-xl cursor-grab active:cursor-grabbing border'>
                                <li className='flex flex-col items-center gap-y-4 text-center'>
                                    <figure>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="230" height="80" viewBox="0 0 201 165">
                                            <g id="Group_1147502" data-name="Group 1147502" transform="translate(-2556 -4848)">
                                                <rect id="Rectangle_179729" data-name="Rectangle 179729" width="201" height="165" rx="10" transform="translate(2556 4848)" fill="#00649e"></rect>
                                                <g id="ethereum_2_" data-name="ethereum (2)" transform="translate(2609 4883)">
                                                    <path id="Path_1613563" data-name="Path 1613563" d="M47.916,0A47.916,47.916,0,1,0,95.831,47.916,47.916,47.916,0,0,0,47.916,0Zm0,92.637A44.721,44.721,0,1,1,92.637,47.916,44.721,44.721,0,0,1,47.916,92.637Z" fill="#fff"></path>
                                                    <path id="Path_1613564" data-name="Path 1613564" d="M58.227,31.922l-19.649,8.39-19.6-8.39a2.425,2.425,0,0,0-2.875,3.718L36.036,61.258a3.255,3.255,0,0,0,5.137,0L61.1,35.64a2.425,2.425,0,0,0-2.875-3.718Zm-37.765,4.11,16.545,7.09V57.3ZM40.2,57.19V43.122l16.532-7.085Z" transform="translate(9.312 18.943)" fill="#fff"></path>
                                                    <path id="Path_1613565" data-name="Path 1613565" d="M61.743,36.408,41.38,10.227a3.338,3.338,0,0,0-5.111,0L15.907,36.408a3.234,3.234,0,0,0,1.278,4.962L37.547,50.1a3.234,3.234,0,0,0,2.555,0l20.363-8.727a3.234,3.234,0,0,0,1.278-4.962ZM37.228,46.48l-16.921-7.3,16.921-6.049Zm3.194-13.348L57.408,39.2l-16.986,7.27Zm0-3.391V14.2L57.138,35.717ZM37.228,14.281V29.742L20.494,35.723Z" transform="translate(9.091 5.397)" fill="#fff"></path>
                                                    <path id="Path_1613566" data-name="Path 1613566" d="M28.725,7.319a38.925,38.925,0,0,1,6.133,0h.129a1.6,1.6,0,0,0,.126-3.194,42.326,42.326,0,0,0-6.644,0,1.6,1.6,0,0,0,.256,3.185Z" transform="translate(16.124 2.385)" fill="#fff"></path>
                                                    <path id="Path_1613567" data-name="Path 1613567" d="M16.408,12.807a1.6,1.6,0,0,0,.9-.281c.847-.583,1.719-1.136,2.6-1.639s1.8-.993,2.715-1.429A1.6,1.6,0,1,0,21.25,6.573c-.99.471-1.98.992-2.94,1.546S16.416,9.264,15.5,9.894a1.6,1.6,0,0,0,.909,2.913Z" transform="translate(8.842 3.833)" fill="#fff"></path>
                                                    <path id="Path_1613568" data-name="Path 1613568" d="M9.894,15.5c-.631.917-1.228,1.864-1.774,2.811S7.044,20.26,6.573,21.25a1.6,1.6,0,1,0,2.878,1.378c.436-.915.917-1.829,1.429-2.715s1.056-1.747,1.639-2.594A1.6,1.6,0,0,0,9.894,15.5Z" transform="translate(3.832 8.844)" fill="#fff"></path>
                                                    <path id="Path_1613569" data-name="Path 1613569" d="M5.851,27a1.6,1.6,0,0,0-1.72,1.465C4.043,29.557,4,30.675,4,31.794s.043,2.236.131,3.322a1.6,1.6,0,0,0,1.6,1.469h.129a1.6,1.6,0,0,0,1.465-1.72c-.088-1.011-.128-2.043-.128-3.071s.04-2.06.121-3.067A1.6,1.6,0,0,0,5.851,27Z" transform="translate(2.389 16.122)" fill="#fff"></path>
                                                    <path id="Path_1613570" data-name="Path 1613570" d="M10.887,43.356c-.513-.888-.993-1.8-1.429-2.715a1.6,1.6,0,1,0-2.885,1.372c.471.99.992,1.98,1.546,2.94s1.145,1.894,1.774,2.811a1.6,1.6,0,0,0,2.632-1.813C11.943,45.113,11.39,44.233,10.887,43.356Z" transform="translate(3.833 23.726)" fill="#fff"></path>
                                                    <path id="Path_1613571" data-name="Path 1613571" d="M22.621,52.935c-.915-.436-1.829-.917-2.715-1.437s-1.747-1.056-2.594-1.639A1.6,1.6,0,1,0,15.5,52.491c.917.639,1.864,1.228,2.811,1.774s1.952,1.075,2.942,1.546a1.6,1.6,0,1,0,1.372-2.885Z" transform="translate(8.843 29.606)" fill="#fff"></path>
                                                    <path id="Path_1613572" data-name="Path 1613572" d="M34.858,53.926a38.924,38.924,0,0,1-6.133,0,1.6,1.6,0,1,0-.256,3.185c1.086.088,2.2.131,3.322.131s2.236-.043,3.322-.131a1.6,1.6,0,1,0-.256-3.185Z" transform="translate(16.124 32.201)" fill="#fff"></path>
                                                    <path id="Path_1613573" data-name="Path 1613573" d="M45.951,49.86c-.847.583-1.719,1.136-2.6,1.639s-1.8.993-2.715,1.437a1.6,1.6,0,1,0,1.372,2.885c.99-.479,1.98-.992,2.94-1.546s1.9-1.144,2.813-1.774a1.6,1.6,0,0,0-1.813-2.632Z" transform="translate(23.726 29.612)" fill="#fff"></path>
                                                    <path id="Path_1613574" data-name="Path 1613574" d="M55.064,39.883a1.6,1.6,0,0,0-2.129.757c-.436.915-.917,1.829-1.437,2.715s-1.056,1.747-1.639,2.594a1.6,1.6,0,1,0,2.632,1.813c.639-.917,1.228-1.864,1.774-2.811S55.34,43,55.811,42.009A1.6,1.6,0,0,0,55.064,39.883Z" transform="translate(29.606 23.725)" fill="#fff"></path>
                                                    <path id="Path_1613575" data-name="Path 1613575" d="M55.391,36.586h.129a1.6,1.6,0,0,0,1.6-1.469c.081-1.086.125-2.2.125-3.322s-.043-2.236-.131-3.322A1.58,1.58,0,0,0,55.391,27a1.6,1.6,0,0,0-1.465,1.72c.081,1.006.121,2.038.121,3.067s-.04,2.06-.121,3.067a1.6,1.6,0,0,0,1.465,1.73Z" transform="translate(32.2 16.122)" fill="#fff"></path>
                                                    <path id="Path_1613576" data-name="Path 1613576" d="M49.863,17.314c.583.847,1.136,1.719,1.639,2.6s.993,1.8,1.437,2.715a1.6,1.6,0,0,0,1.437.91,1.613,1.613,0,0,0,.685-.16,1.6,1.6,0,0,0,.755-2.129c-.479-.99-.992-1.981-1.546-2.94s-1.144-1.9-1.774-2.813a1.6,1.6,0,1,0-2.632,1.813Z" transform="translate(29.61 8.839)" fill="#fff"></path>
                                                    <path id="Path_1613577" data-name="Path 1613577" d="M44.966,8.125c-.958-.554-1.952-1.075-2.942-1.546a1.6,1.6,0,1,0-1.37,2.885c.915.436,1.829.917,2.715,1.429s1.747,1.056,2.594,1.639A1.6,1.6,0,1,0,47.777,9.9C46.86,9.27,45.913,8.671,44.966,8.125Z" transform="translate(23.713 3.827)" fill="#fff"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </figure>
                                    <div className="flex flex-column justify-center gap-y-3 ">
                                        <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'> Chronos</h3>
                                        <p className='font-normal text-sm'>Proficient in Accurate and Reliable &nbsp; Geolocation.</p>
                                    </div>
                                </li>
                            </SwiperSlide >

                            <SwiperSlide className='min-h-[220px] rounded-xl cursor-grab active:cursor-grabbing border'>
                                <li className='flex flex-col items-center gap-y-4 text-center'>
                                    <figure>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="230" height="80" viewBox="0 0 201 165">
                                            <g id="Group_1147502" data-name="Group 1147502" transform="translate(-2556 -4848)">
                                                <rect id="Rectangle_179729" data-name="Rectangle 179729" width="201" height="165" rx="10" transform="translate(2556 4848)" fill="#00649e"></rect>
                                                <g id="ethereum_2_" data-name="ethereum (2)" transform="translate(2609 4883)">
                                                    <path id="Path_1613563" data-name="Path 1613563" d="M47.916,0A47.916,47.916,0,1,0,95.831,47.916,47.916,47.916,0,0,0,47.916,0Zm0,92.637A44.721,44.721,0,1,1,92.637,47.916,44.721,44.721,0,0,1,47.916,92.637Z" fill="#fff"></path>
                                                    <path id="Path_1613564" data-name="Path 1613564" d="M58.227,31.922l-19.649,8.39-19.6-8.39a2.425,2.425,0,0,0-2.875,3.718L36.036,61.258a3.255,3.255,0,0,0,5.137,0L61.1,35.64a2.425,2.425,0,0,0-2.875-3.718Zm-37.765,4.11,16.545,7.09V57.3ZM40.2,57.19V43.122l16.532-7.085Z" transform="translate(9.312 18.943)" fill="#fff"></path>
                                                    <path id="Path_1613565" data-name="Path 1613565" d="M61.743,36.408,41.38,10.227a3.338,3.338,0,0,0-5.111,0L15.907,36.408a3.234,3.234,0,0,0,1.278,4.962L37.547,50.1a3.234,3.234,0,0,0,2.555,0l20.363-8.727a3.234,3.234,0,0,0,1.278-4.962ZM37.228,46.48l-16.921-7.3,16.921-6.049Zm3.194-13.348L57.408,39.2l-16.986,7.27Zm0-3.391V14.2L57.138,35.717ZM37.228,14.281V29.742L20.494,35.723Z" transform="translate(9.091 5.397)" fill="#fff"></path>
                                                    <path id="Path_1613566" data-name="Path 1613566" d="M28.725,7.319a38.925,38.925,0,0,1,6.133,0h.129a1.6,1.6,0,0,0,.126-3.194,42.326,42.326,0,0,0-6.644,0,1.6,1.6,0,0,0,.256,3.185Z" transform="translate(16.124 2.385)" fill="#fff"></path>
                                                    <path id="Path_1613567" data-name="Path 1613567" d="M16.408,12.807a1.6,1.6,0,0,0,.9-.281c.847-.583,1.719-1.136,2.6-1.639s1.8-.993,2.715-1.429A1.6,1.6,0,1,0,21.25,6.573c-.99.471-1.98.992-2.94,1.546S16.416,9.264,15.5,9.894a1.6,1.6,0,0,0,.909,2.913Z" transform="translate(8.842 3.833)" fill="#fff"></path>
                                                    <path id="Path_1613568" data-name="Path 1613568" d="M9.894,15.5c-.631.917-1.228,1.864-1.774,2.811S7.044,20.26,6.573,21.25a1.6,1.6,0,1,0,2.878,1.378c.436-.915.917-1.829,1.429-2.715s1.056-1.747,1.639-2.594A1.6,1.6,0,0,0,9.894,15.5Z" transform="translate(3.832 8.844)" fill="#fff"></path>
                                                    <path id="Path_1613569" data-name="Path 1613569" d="M5.851,27a1.6,1.6,0,0,0-1.72,1.465C4.043,29.557,4,30.675,4,31.794s.043,2.236.131,3.322a1.6,1.6,0,0,0,1.6,1.469h.129a1.6,1.6,0,0,0,1.465-1.72c-.088-1.011-.128-2.043-.128-3.071s.04-2.06.121-3.067A1.6,1.6,0,0,0,5.851,27Z" transform="translate(2.389 16.122)" fill="#fff"></path>
                                                    <path id="Path_1613570" data-name="Path 1613570" d="M10.887,43.356c-.513-.888-.993-1.8-1.429-2.715a1.6,1.6,0,1,0-2.885,1.372c.471.99.992,1.98,1.546,2.94s1.145,1.894,1.774,2.811a1.6,1.6,0,0,0,2.632-1.813C11.943,45.113,11.39,44.233,10.887,43.356Z" transform="translate(3.833 23.726)" fill="#fff"></path>
                                                    <path id="Path_1613571" data-name="Path 1613571" d="M22.621,52.935c-.915-.436-1.829-.917-2.715-1.437s-1.747-1.056-2.594-1.639A1.6,1.6,0,1,0,15.5,52.491c.917.639,1.864,1.228,2.811,1.774s1.952,1.075,2.942,1.546a1.6,1.6,0,1,0,1.372-2.885Z" transform="translate(8.843 29.606)" fill="#fff"></path>
                                                    <path id="Path_1613572" data-name="Path 1613572" d="M34.858,53.926a38.924,38.924,0,0,1-6.133,0,1.6,1.6,0,1,0-.256,3.185c1.086.088,2.2.131,3.322.131s2.236-.043,3.322-.131a1.6,1.6,0,1,0-.256-3.185Z" transform="translate(16.124 32.201)" fill="#fff"></path>
                                                    <path id="Path_1613573" data-name="Path 1613573" d="M45.951,49.86c-.847.583-1.719,1.136-2.6,1.639s-1.8.993-2.715,1.437a1.6,1.6,0,1,0,1.372,2.885c.99-.479,1.98-.992,2.94-1.546s1.9-1.144,2.813-1.774a1.6,1.6,0,0,0-1.813-2.632Z" transform="translate(23.726 29.612)" fill="#fff"></path>
                                                    <path id="Path_1613574" data-name="Path 1613574" d="M55.064,39.883a1.6,1.6,0,0,0-2.129.757c-.436.915-.917,1.829-1.437,2.715s-1.056,1.747-1.639,2.594a1.6,1.6,0,1,0,2.632,1.813c.639-.917,1.228-1.864,1.774-2.811S55.34,43,55.811,42.009A1.6,1.6,0,0,0,55.064,39.883Z" transform="translate(29.606 23.725)" fill="#fff"></path>
                                                    <path id="Path_1613575" data-name="Path 1613575" d="M55.391,36.586h.129a1.6,1.6,0,0,0,1.6-1.469c.081-1.086.125-2.2.125-3.322s-.043-2.236-.131-3.322A1.58,1.58,0,0,0,55.391,27a1.6,1.6,0,0,0-1.465,1.72c.081,1.006.121,2.038.121,3.067s-.04,2.06-.121,3.067a1.6,1.6,0,0,0,1.465,1.73Z" transform="translate(32.2 16.122)" fill="#fff"></path>
                                                    <path id="Path_1613576" data-name="Path 1613576" d="M49.863,17.314c.583.847,1.136,1.719,1.639,2.6s.993,1.8,1.437,2.715a1.6,1.6,0,0,0,1.437.91,1.613,1.613,0,0,0,.685-.16,1.6,1.6,0,0,0,.755-2.129c-.479-.99-.992-1.981-1.546-2.94s-1.144-1.9-1.774-2.813a1.6,1.6,0,1,0-2.632,1.813Z" transform="translate(29.61 8.839)" fill="#fff"></path>
                                                    <path id="Path_1613577" data-name="Path 1613577" d="M44.966,8.125c-.958-.554-1.952-1.075-2.942-1.546a1.6,1.6,0,1,0-1.37,2.885c.915.436,1.829.917,2.715,1.429s1.747,1.056,2.594,1.639A1.6,1.6,0,1,0,47.777,9.9C46.86,9.27,45.913,8.671,44.966,8.125Z" transform="translate(23.713 3.827)" fill="#fff"></path>
                                                </g>
                                            </g>
                                        </svg>
                                    </figure>
                                    <div className="flex flex-column justify-center gap-y-3 ">
                                        <h3 className='md:text-3xl tablet:text-2xl sm:text-xl font-bold'>Telos EVM</h3>
                                        <p className='font-normal text-sm'>Robust and Scalable Platform for Web 3.0.</p>
                                    </div>
                                </li>
                            </SwiperSlide >
                        </Swiper>
                    </div>
                </div>
            </div>

            {/* Diversified Software section Carasoul*/}

            <div >
                <div data-aos="fade-up" className='container text-center md:py-4'>
                    <h2 className='md:text-5xl tablet:text-4xl sm:text-2xl font-bold'>Diversified Software Development <span className="md:block">Catering Every Industry</span></h2>
                    <p className='tablet:text-xl font-normal tablet:leading-8 pt-3'>From healthcare and finance to video games and dating apps, our blockchain software development company flaunts expertise in every business niche.</p>
                </div>
                <div>
                    <Swiper
                        spaceBetween={0}
                        centeredSlides={true}
                        loop={true}
                        autoplay={{
                            delay: 10000,
                            disableOnInteraction: false,
                        }}

                        navigation={true}
                        modules={[Autoplay, Navigation]}
                        className="mySwiper "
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
                        <SwiperSlide className='rounded-xl py-3  hover:cursor-grab'>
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
                                <figure>
                                    <img
                                        src={RealEstate}
                                        alt="RealEstate"
                                    />
                                </figure>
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


            <div className='container mx-auto sm:py-4 md:py-10'>
                <div className=' relative flex items-center justify-center w-auto h-[300px] bg-[#eaeaea] rounded-3xl'>
                    <div className='flex w-full flex-row justify-center items-center'>
                        <div data-aos="fade-right" className='p-8 space-y-7'>
                            <h1 className='lg:text-4xl sm:text-2xl tablet:text-3xl font-bold w-full leading-relaxed' style={{ lineHeight: '1.4' }}>Couldn't Find Your Industry?</h1>
                            <p className='text-sm font-bold text-primaryText' style={{ lineHeight: '1.4' }}>Don't worry, our expert will reach out to you with relevant & robust blockchain Software development solutions.</p>
                            <div className='mt-12'>
                                <button className='text-[20px] p-[12px] font-semibold rounded-lg bg-whiteBg hover:text-white hover:bg-primaryBg transition-all duration-500 ease-in-out'>
                                    Get a Quote &nbsp;<span><EastSharpIcon /></span>
                                </button>
                            </div>
                        </div>
                        <div className='tablet:block sm:hidden w-1/2'>
                            <figure>
                                <img src={BlockchainCTA1} alt="BlockchainCTA1" className='absolute -top-35 right-12 bottom-0 object-contain h-[380px]' />
                            </figure>
                        </div>
                    </div>
                </div>
            </div>
            <section>
                <div className=' sm:hidden md:block bg-[#002033] pt-[240px]  pb-[300px]'>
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
                                            </svg>
                                        </figure>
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
                                        </svg>
                                    </figure>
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
                <div className='container mx-auto md:py-16 sm:py-5'>
                    <div className='relative flex w-full tablet:h-[320px] sm:h-[280px] bg-[#eaeaea] rounded-3xl z-20 '>
                        <div className='flex flex-row justify-between'>
                            <div className='p-8 space-y-6'>
                                <h1 className='md:text-5xl tablet:text-3xl sm:text-xl font-bold w-full leading-relaxed' style={{ lineHeight: '1.4' }}>We Practice What We Preach, <span className='md:block md:text-4xl'>We Deliver What We Promise.</span></h1>
                                <p className='md:text-xl sm:text-sm font-normal' style={{ lineHeight: '1.4' }}>Witness the Revolution with Apptunix and Innovate Your Business.</p>
                                <div >
                                    <button data-aos="flip-left" className='btn bg-gradiBg'
                                        onClick={() => setEngagementModelOpen(true)}>
                                        Light up your Idea! &nbsp;<span><EastSharpIcon /></span>
                                    </button>
                                </div>
                            </div>
                            <div className='sm:hidden tablet:block'>
                                <figure data-aos="zoom-in">
                                    <img src={Blockchain2} alt="BlockchainCTA3" className='absolute right-12 bottom-0 object-contain h-[280px]' />
                                </figure>
                            </div>
                        </div>
                    </div>
                </div>

            </section>
            {/* reuseable component section */}
            <section>
                <ChooseUsCards />
            </section>
            <section>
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
                            SCube is a leading, web3-ready developer specializing in blockchain, metaverse, Defi, and NFT dApp platform development services. We are a reputed blockchain app development company offering services around the globe.
                        </AccordionBody>
                    </Accordion>
                </div>
            </section>
            <section>
                <ContactForm />
            </section>
            {
                isEngagementModelOpen &&
                <EngagementModel onClose={() => setEngagementModelOpen()} />
            }
        </>
    )
}
