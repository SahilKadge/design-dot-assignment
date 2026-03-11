import Image from 'next/image'
import React from 'react'
import { CustomButton } from '../common/CustomButton'
import { Tooltip } from '../ui/ToolTip';

const people = [
    {
        id: 1,
        name: "John Doe",
        designation: "Software Engineer",
        image: "./dumy4.png"
        //   "https://images.unsplash.com/photo-1599566150163-29194dcaad36?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=3387&q=80",
    },
    {
        id: 2,
        name: "Robert Johnson",
        designation: "Product Manager",
        image: "./dumy1.png"
        //   "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    {
        id: 3,
        name: "Jane Smith",
        designation: "Data Scientist",
        image: "./dumy2.png"
        //   "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8YXZhdGFyfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60",
    },
    {
        id: 4,
        name: "View More",
        designation: "",
        image: "./dumy3.png"
        //   "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGF2YXRhcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=800&q=60",
    },

];


const Hero = () => {
    return (
        <div className='relative h-fit md:h-screen w-full bg-[#00338D] overflow-hidden '>
            <div className='h-[20%] mt-[80px] md:mt-[160px] lg:mt-0 lg:h-full lg:absolute lg:right-[10%] flex items-center justify-center'>
                <img src={'./hero2.png'} className='h-full w-[80%] lg:h-[60%] lg:w-auto rounded-2xl object-cover' />
            </div>
            <div className=' relative flex flex-col items-center lg:items-start justify-center h-fit lg:h-full w-full  overflow-x-hidden px-[5%] mt-[70px] xl:mt-[100px]'>
                <div className='font-bold text-[#B8B3B3] text-[10px] md:text-[12px] xl:text-[16px] uppercase'>Accountants and Global Business Advisors</div>
                <div className='font-poppins font-bold text-center lg:text-start text-[30px] md:text-[50px] lg:text-[40px] xl:text-[50px] 2xl:text-[64px] leading-[40px] md:leading-[55px] lg:leading-[50px] xl:leading-[60px] text-[#FFFFFF] mt-[20px] '>
                    EMPOWERED <br className='' />
                    WORKPLACES</div>
                <div className='bg-[#D9D9D9] h-[2px] lg:h-[4.5px] w-[50%] lg:w-[300px] 2xl:w-[440px] mt-[12px] lg:mt-[5.5px] rounded-full'></div>
                <div className='font-poppins text-[#FFFFFF] font-light text-[10px] md:text-[16px] lg:text-[14px] xl:text-[16px] w-[80%] md:w-[60%] lg:w-[450px] mt-[37px] text-center lg:text-start '>
                    by fostering inclusivity, encouraging growth, promoting collaboration, valuing diversity, supporting innovation, and building trust for shared success.
                </div>
                <div className='mt-[40px] xl:mt-[80px]'>
                    <CustomButton />
                </div>
                <div className='text-[10px] md:text-[12px] xl:text-[14px] font-semibold text-[#FFFFFF] font-poppins uppercase mt-[40px] xl:mt-[80px] text-center lg:text-start'>Accounting, Taxation, & Business Advisory between India, Japan, and the World</div>
            </div>
            <div className='flex w-full lg:w-fit justify-center gap-[45px] md:absolute bottom-[4%] right-[3.5%] my-[30px] lg:my-0 '>
                <div className='flex flex-row items-center justify-center '>
                    <Tooltip items={people} />
                </div>
                <div className='text-white font-poppins'>
                    <span className='text-[28px] xl:text-[32px] font-semibold uppercase '>250 +</span> <br />
                     <div className='text-[10px] font-medium '>Enjoy Working</div> <br/>
                     <div className='text-[10px] font-medium mt-[-25px]'> with us</div>
                </div>
            </div>
        </div>
    )
}

export default Hero
