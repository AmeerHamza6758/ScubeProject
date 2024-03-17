import React from 'react'
import EastOutlinedIcon from '@mui/icons-material/EastOutlined';
import Blockchain from '../assets/png/blockchain development/blkchn_cta1.jpg'
import BlockchainServiceCards from 'component/blockchainServiceCards';
import BlockchainNetworkSupport from 'component/blockchainNetworkSupport';
export default function BlockChainDevelopmentService() {
    const handleClick = () => {
        // Add your button click logic here
        console.log('Button clicked!');
    };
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
            <section className='container'>
            <BlockchainNetworkSupport />
            </section>
        </>
    )
}
