import React, { useState } from 'react'
import PortfolioModal from 'service/portfolioModal';
import SearchIcon from '@mui/icons-material/Search';
import Androidicon from 'assets/png/portflio/android.png'
import IosStore from 'assets/png/portflio/iosStore.png'
import WebIcon from 'assets/png/portflio/webicon.png'
// importing all background images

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
import { Android } from '@mui/icons-material';
export default function Portfolio() {

    // State to track the selected category
    const [selectedCategory, setSelectedCategory] = useState('All');

    const handleCategoryClick = (clickedCategory) => {
        setSelectedCategory(clickedCategory);
    };

    const getFilteredCards = () => {
        if (selectedCategory === 'All') {
            return PortfolioModal; // Return all cards if category is 'All'
        }
        else if (selectedCategory === 'Automation') {
            return PortfolioModal.filter(card => card.type === 'automation');
        }
        else if (selectedCategory === 'Comminucation') {
            return PortfolioModal.filter(card => card.type === 'communication');
        }
        else if (selectedCategory === 'Healthcare') {
            return PortfolioModal.filter(card => card.type === 'healthcare');
        }
        else if (selectedCategory === 'Car Rental') {
            return PortfolioModal.filter(card => card.type === 'carRental');
        }
        else if (selectedCategory === 'Education') {
            return PortfolioModal.filter(card => card.type === 'education');
        }
        else if (selectedCategory === 'Music') {
            return PortfolioModal.filter(card => card.type === 'music');
        }
        else if (selectedCategory === 'Entertainment') {
            return PortfolioModal.filter(card => card.type === 'entertainment');
        }
        else if (selectedCategory === 'Ecommerce App') {
            return PortfolioModal.filter(card => card.type === 'ecommerceApp');
        }
        else if (selectedCategory === 'Travel & Tourism') {
            return PortfolioModal.filter(card => card.type === 'travelAndTourism');
        }
        else if (selectedCategory === 'Gaming') {
            return PortfolioModal.filter(card => card.type === 'gaming');
        }
        else if (selectedCategory === 'Finance') {
            return PortfolioModal.filter(card => card.type === 'finance');
        }
        else if (selectedCategory === 'Real Estate') {
            return PortfolioModal.filter(card => card.type === 'realEstate');
        }
        else {
            return PortfolioModal.filter(card => card.type === 'marketting');
        }
    };

    // List of categories
    const categories = [
        'All',
        'Automation',
        'Comminucation',
        'Car Rental',
        'Education',
        'Ecommerce App',
        'Entertainment',
        'Finance',
        'Gaming',
        'Healthcare',
        'Music',
        'Marketting',
        'Real Estate',
        'Travel & Tourism',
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
                        {/* <div>
                            <input type="text" className='border-2 w-[160px] absolute' />
                            <button>
                                <SearchIcon className='relative -right-[134px] bg-[#00649E] text-white rounded p-1' />
                            </button>
                        </div> */}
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
                                            <img src={card.titleImg} alt="" className='w-[100px] h-[100px]' />
                                            <h1 style={{ color: `${card.titleColor}`, fontSize: "27px", fontWeight: "bolder", paddingLeft: "10px" }}>{card.title}</h1>
                                        </div>
                                        <p className='w-[400px]'>{card.description}</p>
                                        <div className='flex flex-row justify-between w-[80%]'>
                                            {card.platform === "Web" && (
                                                <div className='flex flex-row justify-between w-80'>
                                                    <div className=''>
                                                        <h5>Platforms</h5>
                                                        <p className='font-bold'>{card.platform}</p>
                                                    </div>
                                                </div>
                                            )}
                                            {card.platform === "Android,Web and iOS" && (
                                                <div className='w-100'>
                                                    <div className='flex flex-row justify-between w-80'>
                                                        <h5>Downloads</h5>
                                                        <h5 className='ms-4'>Platforms</h5>
                                                    </div>
                                                    <div className='flex flex-row justify-between pt-0 mt-0 font-bold'>
                                                        <p>{card.downloads}</p>
                                                        <p className='text-center'>{card.platform}</p>
                                                    </div>
                                                </div>
                                            )}
                                            {card.platform === "Android and iOS" && (
                                                <div className=' w-100'>
                                                    <div className='flex flex-row justify-between'>
                                                        <h5>Downloads</h5>
                                                        <h5 className='ms-4'>Platforms</h5>
                                                    </div>
                                                    <div className='flex flex-row justify-between pt-0 mt-0 font-bold'>
                                                        <p>{card.downloads}</p>
                                                        <p >{card.platform}</p>
                                                    </div>
                                                </div>
                                            )}
                                            {/* <h5>Downloads</h5>
                                            <h5 className='ms-4'>Platforms</h5> */}
                                        </div>
                                        {card.platform === "Web" && (
                                            <div className='flex flex-row justify-between w-80'>
                                                <a href={card.weblink} target="_blank" rel='noreferrer'>
                                                    <img src={WebIcon} alt="WebIcon" style={{ width: "40px" }} />
                                                </a>
                                            </div>
                                        )}
                                        {card.platform === "Android,Web and iOS" && (
                                            <div className='flex flex-row justify-between w-80'>
                                                <a href={card.weblink} target="_blank" rel='noreferrer'>
                                                    <img src={WebIcon} alt="WebIcon" style={{ width: "40px" }} />
                                                </a>
                                                <a href={card.weblink} target="_blank" rel='noreferrer'>
                                                    <img src={Androidicon} alt="Androidicon" style={{ width: "40px" }} />
                                                </a>
                                                <a href={card.iOSlink} target="_blank" rel='noreferrer'>
                                                    <img src={IosStore} alt="IoSstore" style={{ width: "40px" }} />
                                                </a>
                                            </div>
                                        )}
                                        {card.platform === "Android and iOS" && (
                                            <div className='flex flex-row justify-between w-80'>
                                                <a href={card.weblink} target="_blank" rel='noreferrer'>
                                                    <img src={WebIcon} alt="WebIcon" style={{ width: "40px" }} />
                                                </a>
                                                <a href={card.weblink} target="_blank" rel='noreferrer'>
                                                    <img src={Androidicon} alt="Androidicon" style={{ width: "40px" }} />
                                                </a>
                                                <a href={card.iOSlink} target="_blank" rel='noreferrer'>
                                                    <img src={IosStore} alt="IoSstore" style={{ width: "40px" }} />
                                                </a>
                                            </div>
                                        )}

                                    </div>
                                    <div className='flex items-end flex-end w-[50%]'>
                                        <img src={card.mobileImg} alt="card" className='w-[200px]' />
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
