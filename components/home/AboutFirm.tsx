import React from 'react'
import { FaCaretDown } from "react-icons/fa"

const Data1 = [
    {title: '250+', subTitle: 'Professional Staff Members Globally'},
    {title: '1000+', subTitle: 'Clients in the HLS Global Network'},
]

const Data2 = [
    {title: '35+', subTitle: 'Years of Experience Connecting Japan and the World'},
    {title: '15+', subTitle: 'Countries Covered With Our Alliance Network'},
]
const AboutFirm = () => {
    return (
        <div className='flex flex-col lg:flex-row px-[5%] h-fit mt-[60px] lg:mt-[103px] '>
            <div className='relative flex flex-col lg:flex-row w-full lg:w-[55%] xl:w-[60%]  gap-[50px] lg:gap-[20px] xl:gap-[30px] 2xl:gap-[50px] h-fit'>
                <img src={'./map.png'} className='absolute left-0 top-0' />
                <div className='hidden lg:flex w-[20%] h-[100px] xl:h-[150px] 2xl:h-[200px] bg-[#EEEEEE] relative  items-end justify-start rounded-[20px] text-[#000000] text-[12px] xl:text-[18px] 2xl:text-[24px] font-poppins font-semibold p-[14px] 2xl:p-[24px] '>
                    ABOUT <br/>
                    FIRM
                </div>
                <div className='flex lg:hidden flex-col md:flex-row md:justify-between md:items-center'>
                    <div className='text-black relative font-poppins text-[18px] md:text-[24px] font-medium'>ABOUT FIRM</div>
                    <div className='relative flex justify-end'>
                        <div className='flex rounded-full bg-[#FF7300] px-[10px] py-[4px] w-fit gap-[20px] justify-between items-center h-fit font-poppins font-semibold '>
                                <div className='text-[10px]'>We are located</div>
                                <div className='flex gap-[8px] text-[10px] items-center'>INDIA <FaCaretDown/></div>
                            </div>
                    </div>
                </div>
                <div className='relative w-full lg:w-[80%] lg:pr-[5%] xl:pr-[15%] '>
                    <div className='font-poppins font-normal text-[#333333] text-[18px] md:text-[24px] lg:text-[16px] xl:text-[20px] 2xl:text-[24px] '>HLS Global Group </div>
                    <div className='font-poppins font-normal text-[#333333] text-[12px] md:text-[16px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px] mt-[24px] text-justify '> 
                        is an international accounting and business advisory firm with a focus on providing superior services in the areas of accounting, tax, audit, advisory, and consulting. Founded in 1990, we pride ourselves in delivering the highest levels of quality and customer service while remaining cost-effective. We have grown to more than 250 professionals serving clients in the United States, Japan, Mexico, India, Germany, and UAE. While catering to the business requirements of Japanese subsidiaries operating in the United States, Mexico, India, Germany, and UAE, we also provide comprehensive solutions to non-Japanese multinational companies operating in Japan.</div>
                    <div>
                        <div className='grid grid-cols-2 justify-items-center lg:justify-items-start pb-[24px] border-b-1 md:border-b-2 border-[#00338D] w-full mt-[24px] xl:mt-[42px]'>
                            {Data1.map((item, index) => {
                                return (
                                    <div key={index} className='font-poppins w-[90%] md:w-[55%] lg:w-[90%] 2xl:w-[55%]'>
                                        <div className='text-[#333333] font-semibold text-[24px] md:text-[36px] lg:text-[20px] xl:text-[24px] 2xl:text-[36px]'>{item.title}</div>
                                        <div className='font-normal text-[12px] md:text-[16px] lg:text-[10px] xl:text-[12px] 2xl:text-[16px] text-[#333333] '>{item.subTitle}</div>
                                    </div>
                                )
                            })}
                        </div>
                        <div className='grid grid-cols-2 justify-items-center lg:justify-items-start w-full mt-[24px]'>
                            {Data2.map((item, index) => {
                                return (
                                    <div key={index} className='font-poppins w-[90%] md:w-[55%] lg:w-[90%] 2xl:w-[55%]'>
                                        <div className='text-[#333333] font-semibold text-[24px] md:text-[36px] lg:text-[20px] xl:text-[24px] 2xl:text-[36px]'>{item.title}</div>
                                        <div className='font-normal text-[12px] md:text-[16px] lg:text-[10px] xl:text-[12px] 2xl:text-[16px] text-[#333333] '>{item.subTitle}</div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full lg:w-[45%] xl:w-[40%] h-full flex flex-col items-center lg:items-end gap-[20px] mt-[48px] lg:mt-0 '>
                            <div className='hidden lg:flex rounded-full bg-[#FF7300] flex px-[20px] py-[10px] lg:w-[70%] xl:w-[60%] 2xl:w-[50%] justify-between items-center h-fit font-poppins font-semibold '>
                                <div className='lg:text-[8px] xl:text-[10px] 2xl:text-[12px]'>We are located</div>
                                <div className='flex gap-[8px] lg:text-[10px] xl:text-[12px] 2xl:text-[15px] items-center'>INDIA <FaCaretDown/></div>
                            </div>
                            <div>
                                <img src={'./building.png'} alt='building'  />
                            </div>
            </div>
            <div>

            </div>
        </div>
    )
}

export default AboutFirm
