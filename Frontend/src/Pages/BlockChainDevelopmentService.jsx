import React from 'react'
import EastOutlinedIcon from '@mui/icons-material/EastOutlined';
import Blockchain from '../assets/png/blockchain development/blkchn_cta1.jpg'
import BlockchainServiceCards from 'component/BlockchainServiceCards';
import blockChainDevServices from 'assets/nav/blockChainServices.webp'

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
                    <div className='mt-[-120px] pt-[200px] bg-[#002033]  space-y-5'>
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
            {/* BlockChain Dev services */}
            <div className='container mx-auto'>
                <div className='flex flex-row gap-x-10 py-5 h-full w-full'>
                    <div className="w-[40%]">
                        <div style={{ position: 'sticky', top: '50px', }}>
                            <div class="flex flex-col gap-y-10 py-5 items-start justify-center">
                                <h2 class="md:text-5xl font-black">Blockchain <span class="block">Networks We</span> Support</h2>
                                <figure>
                                    <img  src={blockChainDevServices} alt="Blockchain Development Support"/>
                                </figure>
                            </div></div>
                    </div>

                    <ul className='w-[60%]'>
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
                                <h3 className='text-3xl font-bold'>Polygon</h3>
                                <p className='font-normal font-normal'>Simplifying Interoperable Networks to Minimize Network Fees.</p>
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
                                <h3 className='text-3xl font-bold'> Solana</h3>
                                <p className='font-normal font-normal'>Streamlined Handling of Thousands of Transactions with Proof-of-History (POH) System.</p>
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
                                <h3 className='text-3xl font-bold'> Cardano</h3>
                                <p className='font-normal font-normal'> Enhanced Security and Scalability with Proof-of-Stake (POS) Timestamping.</p>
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
                                <h3 className='text-3xl font-bold'> EOS</h3>
                                <p className='font-normal font-normal'> Swift and Cost-Effective Transactions.</p>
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
                                <h3 className='text-3xl font-bold'> Chronos</h3>
                                <p className='font-normal font-normal'> Proficient in Accurate and Reliable Geolocation</p>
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
                                <h3 className='text-3xl font-bold'> Telos EVM</h3>
                                <p className='font-normal font-normal'> Robust and Scalable Platform for Web 3.0.</p>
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
                                <h3 className='text-3xl font-bold'> Avalanche</h3>
                                <p className='font-normal font-normal'> Lightning-Fast Transactions Empowered by the Consensus Protocol.</p>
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
                                <h3 className='text-3xl font-bold'> Aurora</h3>
                                <p className='font-normal font-normal'>Top-notch Encryption with Isolated Networking</p>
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
                                <h3 className='text-3xl font-bold'> XinFin</h3>
                                <p className='font-normal font-normal'> Ideal for Tokenization and Digitization</p>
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
                                <h3 className='text-3xl font-bold'> xDai/Gnosis</h3>
                                <p className='font-normal font-normal'> Offers a Stable, Fast, and Affordable Transaction Network.</p>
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
                                <h3 className='text-3xl font-bold'> Fantom</h3>
                                <p className='font-normal font-normal'> Rapid Transactions with Minimal Network Fees.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}
