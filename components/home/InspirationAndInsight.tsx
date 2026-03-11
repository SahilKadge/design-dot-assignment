'use client'
import { useState } from "react"


const insightsData = [
    
    {
        index: 1,
        mainTitle: 'Pre-market Entry',
        imageTitle: 'Pre-Market',
        mainText: 'Pre-market entry means trading securities before regular market hours to react to overnight news, with lower liquidity and wider spreads.',
        imageText: 'Evaluating Supply Chain Readiness Before Committing Capital in Emerging Markets',
        image: './insights1.jpg'
    },
    {
        index: 2,
        mainTitle: 'Operations',
        imageTitle: 'Operations',
        mainText: 'Planning, organizing, and managing processes to efficiently produce goods or services, ensuring quality, cost-effectiveness, and customer satisfaction.',
        imageText: 'Planning, organizing, and managing processes to efficiently produce goods or services, ensuring quality, cost-effectiveness, and customer satisfaction.',
        image: './insights2.jpg'
    },
    {
        index: 3,
        mainTitle: 'Growth & Expansion',
        imageTitle: <p>Growth & <br/> Expansion</p>,
        mainText: 'Increasing business size, market reach, revenue, and resources to achieve long-term sustainability and competitive advantage.',
        imageText: 'Increasing business size, market reach, revenue, and resources to achieve long-term sustainability and competitive advantage.',
        image: './insights3.jpg'
    },
   
]
const InspirationAndInsight = () => {
    const [activeIndex, setActiveIndex] = useState(1)
    return (
        <div className='flex flex-col lg:flex-row px-[5%] h-fit my-[60px] lg:my-[103px] '>
            <div className=' flex flex-col lg:flex-row w-full lg:w-[55%] xl:w-[60%] gap-[50px] lg:gap-[20px] xl:gap-[30px] 2xl:gap-[50px] h-fit'>
                
                <div className='hidden lg:flex w-[20%] h-[100px] xl:h-[150px] 2xl:h-[200px] bg-[#EEEEEE] relative  items-end justify-start rounded-[20px] text-[#000000] text-[12px] xl:text-[18px] 2xl:text-[24px] font-poppins font-semibold p-[14px] 2xl:p-[24px] '>
                    INSPIRATION & 
                    INSIGHTS
                </div>
                <div className='flex lg:hidden flex-col md:flex-row md:justify-between md:items-center'>
                    <div className='text-black  font-poppins text-[18px] md:text-[24px] font-medium'>INSPIRATION & INSIGHTS</div>
                    
                </div>
                <div className=' w-full lg:w-[80%] lg:pr-[15%] flex flex-col gap-[33px] '>
                    {
                        insightsData.map((item)=> {
                            return (
                                <div key={item.index} onClick={() => setActiveIndex(item.index)} className={`border-b-0 md:border-b-2 pb-[10px] cursor-pointer font-poppins ${activeIndex === item.index ? 'border-b-[#00338D] text-[#00338D] ' : 'border-b-black text-[#000000]' }`}>
                                    <div className="font-semibold text-[16px] lg:text-[12px] xl:text-[14px] 2xl:text-[16px] mb-[2px]" >{item.mainTitle}</div>
                                    <div className="font-normal text-[14px] lg:text-[10px] xl:text-[12px] 2xl:text-[14px]">{item.mainText}</div>
                                    <img src={item.image} className="mt-[20px] w-full h-auto rounded-[8px] block md:hidden" />
                                </div>
                            )
                        })
                    }
                    
                </div>
            </div>
            <div className='w-full lg:w-[45%] xl:w-[40%] h-full hidden md:flex gap-[20px] lg:gap-[12px] xl:gap-[14px] 2xl:gap-[20px] mt-[48px] lg:mt-0 '>
                   {
                    insightsData.map((item) => {
                        return (
                            <div onClick={() => setActiveIndex(item.index)} key={item.index} className={`relative cursor-pointer ${activeIndex === item.index ? 'w-[60%]': 'w-[20%]'} h-[400px] rounded-[20px]  transition-all duration-500 ease-in-out  overflow-hidden`}>
                                <img src={item.image} className="h-full w-full object-cover rounded-[20px]" />
                                <div style={{background: 'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(12, 27, 54, 0.79) 90%)'}} className="absolute h-full w-full top-0 left-0 z-10"> </div>
                                <div className="absolute pl-[5%] pb-[5%] z-20 bottom-0 left-0">
                                    <div className={`text-[20px] lg:text-[14px] xl:text-[16px] 2xl:text-[20px] font-semibold font-poppins text-white ${activeIndex === item.index ? 'rotate-0':'-rotate-90 mb-[45px]'} `}>{item.imageTitle}</div>
                                    {activeIndex === item.index && <div className="text-[16px] lg:text-[10px] xl:text-[14px] 2xl:text-[16px] font-normal font-poppins text-white">{item.imageText}</div>}
                                </div>
                            </div>
                        )
                    })
                   }         
                            
            </div>
            <div>

            </div>
        </div>
    )
}

export default InspirationAndInsight
