import React, { useState, useEffect } from 'react'
import { Link, Outlet } from 'react-router-dom'
import PakistanIcon from '../assets/Images/pkFlag-icon.png'
import StarIcon from '@mui/icons-material/Star';
import XIcon from '@mui/icons-material/X';
import FacebookSharpIcon from '@mui/icons-material/FacebookSharp';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import EngagementModel from 'Pages/EngagementModel';
// navbar images
import Mobiledevelopment from 'assets/nav/appDevelopment.png'
import Enterprisedevelopment from 'assets/nav/enterpriseSoftware.png'
import Blockchain from 'assets/nav/blockchain.png'
import Developmentteam from 'assets/nav/developmentteam.png'
import ScubeLogo from 'assets/nav/scubelogo.png'
import PhoneLogo from 'assets/nav/icons8-phone-80.png'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

export default function Navbar() {
    const [isEngagementModelOpen, setEngagementModelOpen] = useState(false);

    const openEngagementModel = () => {
        console.log("Opening Engagement Model");
        setEngagementModelOpen(true);
    };

    const closeEngagementModel = () => {
        console.log("Closing Engagement Model");
        setEngagementModelOpen(false);
    };
    // text animation below
    const [position, setPosition] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setPosition((prevPosition) => prevPosition - 1);
        }, 30);

        return () => clearInterval(intervalId);
    }, []);
    return (
        <>
            <header className='relative bg-red-500 w-full'style={{outline: '4px solid red'}}>
                <div className='sticky top-0  z-50'>
                    <div className=' bg-[var(--navbg-contact-color)] pr-16 flex items-center justify-end'>
                        <ul className='flex items-center space-x-2 text-white p-1 '>
                            <li>
                                <figure>
                                    <img className='w-7' src={PhoneLogo} alt="Phone Icon" />
                                </figure>
                            </li>
                            <li className='flex items-center gap-x-1 font-semibold'>
                                <figure>
                                    <img src={PakistanIcon} alt="PakistanIcon" className='w-6' />
                                </figure>
                                <a href="tel:+923126747241">(+92) 3126747241</a>
                            </li>
                            <li className='border-[2px] h-6 mx-2'>

                            </li>
                            <li className='flex items-center gap-x-1 font-semibold'>
                                <figure>
                                    <img src={PakistanIcon} alt="PakistanIcon" className='w-6' />
                                </figure>
                                <a href="tel:+923027655876">(+92) 3027655876</a>
                            </li>
                        </ul>
                    </div>
                    <nav className='px-20 py-2 flex flex-row justify-between bg-whiteBg'>
                        <Link to={'/'}>
                            <img src={ScubeLogo} alt="ScubeLogo" style={{ width: "140px" }} />
                        </Link>
                        <div className='flex flex-nowrap text-md font-semibold text-text'>
                            <ul className='flex justify-between items-center gap-3 relative'>
                                <li className='group'>
                                    <a className='hover:text-[var(--navbg-contact-color)] ' href='##'>Services
                                        <span ><ArrowDropDownIcon /></span>
                                    </a>
                                    <ul className='absolute rounded-4 top-5 hidden z-10 border-2 bg-white text-black group-hover:block mt-2 p-2 space-y-2' style={{ left: "-280px" }}>
                                        <div className='flex justify-between w-100'>
                                            <div className='w-100'>
                                                <li className='flex items-center'>
                                                    <figure>
                                                        <img src={Mobiledevelopment} alt='Mobile App development' style={{ width: "50px" }} />
                                                    </figure>
                                                    <Link to="services/mobile-app" className='pl-2'>Mobile App Development</Link>
                                                </li>
                                                <li className='flex items-center'>
                                                    <figure>
                                                        <img src={Enterprisedevelopment} alt='Mobile App development' style={{ width: "50px" }} />
                                                    </figure>
                                                    <Link to="##" className='pl-2'>Enterprise Software Development</Link>
                                                </li>
                                            </div>
                                            <div className='ps-2 w-100'>
                                                <li className='flex justify-between'>
                                                    <figure>
                                                        <img src={Blockchain} alt='Mobile App development' style={{ width: "50px" }} />
                                                    </figure>
                                                    <Link to="##" className='pl-2'>Blockchain Development Services</Link>
                                                </li>
                                                <li className='flex items-center'>
                                                    <figure>
                                                        <img src={Developmentteam} alt='Mobile App development' style={{ width: "50px" }} />
                                                    </figure>
                                                    <Link to='dedicatedTeam' className='pl-2'>Dedicated Development Team</Link>
                                                </li>
                                            </div>
                                        </div>
                                    </ul>
                                </li>
                                <li className='hover:text-[var(--navbg-contact-color)] cursor-pointer'>
                                    <p onClick={openEngagementModel}>Engagement Model</p>
                                </li>

                                <li className='hover:text-[var(--navbg-contact-color)]'>
                                    <Link to="portfolio">Portfolio</Link>
                                </li>
                                <li className='bg-gradiBg bg-primaryBg hover:bg-none rounded-lg p-2 text-white'>
                                    <button onClick={openEngagementModel}>Contact Us</button>
                                </li>
                                <li className='hover:text-[var(--navbg-contact-color)] text-container border-y-[var(--navbg-contact-color)] border-2 shadow-inner'>
                                    <a href="##" className='animated-text' style={{ transform: `translateX(${position}px)` }}>For Entrepreneurs</a>
                                </li>
                            </ul>
                        </div>
                    </nav>
                </div>
            </header >

            <Outlet />

            {isEngagementModelOpen && (
                <EngagementModel onClose={closeEngagementModel} />
            )}
            <footer>
                <div className='bg-dark text-white text-xs'>
                    <div className='bg-[#002033]'>
                        <div className='container mx-auto text-start lg:grid lg:grid-cols-5 lg:gap-3 py-4 sm:flex sm:items-center sm:flex-col md:flex-row md:items-stretch md:justify-between'>
                            <div>
                                <h1 className='text-white text-4xl font-semibold mb-3'><span className='text-secondaryText'>S</span>Cube</h1>
                                <p className='text-sm leading-normal text-white font-productsans mb-3'>Ready to transform your business digitally?  </p>
                                <div className='flex gap-2'>
                                    <h1 className='text-white text-4xl font-semibold mb-3'>Clutch</h1>
                                    <div className='flex flex-col justify-around items-center'>
                                        <span className='text-yellow'>
                                            <StarIcon />
                                            <StarIcon />
                                            <StarIcon />
                                            <StarIcon />
                                        </span>
                                        <p className='text-sm leading-normal text-white font-productsans'>31 Reviews</p>
                                    </div>
                                </div>
                            </div>

                            <div className='lg:block sm:hidden'>
                                <h3 className='text-2xl font-semibold text-white leading-normal mb-3'>Recent e-guides</h3>
                                <ul className='text-sm leading-normal text-white font-productsans'>
                                    <li className='mb-3'>
                                        <Link to='makemoneyfromapp' className='hover:text-aPrimary'>App Monetization Strategies: How to Make Money From an App?</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='electric-vehicle' className='hover:text-aPrimary'>Electric Vehicle Software Development – A Comprehensive Guide</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='enhance-theuk' className='hover:text-aPrimary'>How to Enhance the UX of a Mobile App with Design Thinking: A Comprehensive Guide</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='artificial-intelligence' className='hover:text-aPrimary'>Artificial Intelligence (AI) – The Next Big Thing in Logistics</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='cloud-basedmobile' className='hover:text-aPrimary'>Mastering Cloud-Based Mobile App Development: An Insider’s Guide</Link>
                                    </li>
                                </ul>
                            </div>

                            <div className='lg:block sm:hidden'>
                                <h3 className='text-2xl font-semibold text-white leading-normal mb-3'>Services</h3>
                                <ul className='text-sm leading-normal text-white font-productsans'>
                                    <li className='mb-3'>
                                        <Link to='services/mobile-app' className='hover:text-aPrimary'>Mobile App Development</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <a href='#!' className='hover:text-aPrimary'>Blockchain Development Services</a>
                                    </li>
                                    <li className='mb-3'>
                                        <a href='#!' className='hover:text-aPrimary'>Enterprise Software Development</a>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='dedicatedTeam' className='hover:text-aPrimary'>Dedicated Development Team</Link>
                                    </li>
                                </ul>
                            </div>

                            <div>
                                <h3 className='text-2xl font-semibold text-white  leading-normal mb-3'>Expertise</h3>
                                <ul className='text-sm leading-normal text-white font-productsans'>
                                    <li className='mb-3 cursor-pointer'>
                                        <p onClick={openEngagementModel} className='hover:text-aPrimary'>Metaverse App Development</p>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='arvr-appdevelopment' className='hover:text-aPrimary'>AR / VR App Development</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='nft-marketplace' className='hover:text-aPrimary'>NFT Marketplace Development</Link>
                                    </li>
                                    <li className='mb-3'>
                                        <Link to='iot-appdevelopment' className='hover:text-aPrimary'>IoT App Development</Link>
                                    </li>
                                    <li className='mb-3 cursor-pointer'>
                                        <p onClick={openEngagementModel} className='hover:text-aPrimary'>AI App Development</p>
                                    </li>
                                </ul>
                            </div>

                            <div >
                                <h3 className='text-2xl font-semibold text-white leading-normal mb-3'>Subscribe US</h3>
                                <p className='text-sm leading-normal text-white font-productsans mb-3'>Make the right business move.</p>
                                <form className='w-full'>
                                    <div className='bg-blue-100 h-10 turncate flex items-stretch justify-between rounded-md'>
                                        <input className='w-full border-0 p-3 text-base bg-transparent h-full outline-none' type='email' name='email' placeholder='Email addess' required />
                                        <input className='w-[50%] bg-primaryBg text-base font-semibold h-full rounded-r-md' type='submit' name='subscribers' value='Send' />
                                    </div>
                                    <p className='text-gray-500 border-b border-gray-500-500 p-2 font-productsans text-xs'>Your email ID is confidential.</p>
                                    <ul className='flex items-center justify-between my-3 text-dark'>
                                        <li><Link to={''}><span className='hover:text-secondaryText rounded-full bg-white p-2  h-8 w-8 flex justify-center items-center'>
                                            <XIcon fontSize='small' />
                                        </span></Link></li>

                                        <li>
                                            <Link to=''><span className='hover:text-secondaryText rounded-full bg-white p-2  h-8 w-8 flex justify-center items-center'>
                                                <FacebookSharpIcon fontSize='small' />
                                            </span></Link></li>

                                        <li>
                                            <Link to=''>
                                                <span className='hover:text-secondaryText rounded-full p-2 bg-white h-8 w-8 flex justify-center items-center'>
                                                    <LinkedInIcon fontSize='small' />
                                                </span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to=''>
                                                <span className='hover:text-secondaryText rounded-full p-2 bg-white h-8 w-8 flex justify-center items-center'>
                                                    <YouTubeIcon fontSize='small' />
                                                </span>
                                            </Link>
                                        </li>
                                        <li>
                                            <Link to=''><span className='hover:text-secondaryText rounded-full p-2 bg-white h-8 w-8 flex justify-center items-center'>
                                                <InstagramIcon fontSize='small' />
                                            </span></Link></li>
                                    </ul>
                                </form>
                            </div>
                        </div>
                        <div className='container mx-auto'>
                            <hr />
                            <div className='flex sm:flex-col tablet:flex-row justify-center items-center gap-2 sm:py-2 md:py-0'>
                                <div>
                                    <p className='tablet:py-4 sm:font-bold tablet-font-semibold'>&#169;2024 <span className='text-secondaryText font-bold'>S</span>Cube All Rights Reserved</p>
                                </div>
                                <div className='flex sm:gap-5 font-semibold'>
                                    <Link to='/privacypolicy' className='hover:text-text tablet:p-4'>Privacy Policy</Link>
                                    <Link to='/termsandconditions' className='hover:text-text tablet:p-4'>Terms & Conditions</Link>
                                    <Link to='/termsofservices' className='hover:text-text tablet:p-4'>Terms of Service</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}
