import React from 'react'
import { CustomButton } from '../common/CustomButton'
import { CgArrowLongRight } from "react-icons/cg";

const TopicData = [
    { title: 'Parliament Introduces Income Tax Bill to Reshape India’s Direct Tax Landscape' },
    { title: 'Indian Export Earnings at Risk as U.S. Tariffs Double to 50%' },
    { title: 'India Eases Select BIS Norms While Tightening Overall Standards Enforcement' },
    { title: 'India Modernizes Maritime Law with Carriage of Goods by Sea Bill, 2025' }

]
const HotTopics = () => {
    return (
        <div className='relative flex flex-col lg:flex-row items-center lg:items-start w-full overflow-hidden px-[5%] mt-[19px] p-[5px] h-fit gap-[60px] '>
            <div>
                <CustomButton isArrow={false} background='bg-[#FF7300]' text='HOT TOPICS' />
            </div>
            <div className='grid grid-cols-2 lg:flex justify-items-center lg:justify-between w-full h-full gap-[20px] '>
                {
                    TopicData.map((item, index) => {
                        return (
                            <div
                                key={index}
                                className="border-t-2 border-t-[#00338D] w-[90%] lg:w-fit 2xl:w-[274px]
                                            flex flex-col justify-between
                                            pt-[8px] pb-[20px]
                                            font-poppins text-[12px] md:text-[16px] lg:text-[10px] xl:text-[12px] 2xl:text-[16px]
                                            font-normal text-[#333333]"
                            >
                                <div>{item.title}</div>

                                <div className="flex justify-end text-[14px] lg:text-[14px] 2xl:text-[24px] md:text-[24px] mt-[10px] 2xl:mt-[32px] ">
                                    <CgArrowLongRight />
                                </div>
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default HotTopics
