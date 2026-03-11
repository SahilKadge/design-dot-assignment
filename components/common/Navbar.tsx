'use client'

import Image from "next/image"
import { IoSearch } from "react-icons/io5"
import { FaCaretDown } from "react-icons/fa"
import { HiMenu, HiX } from "react-icons/hi"
import { useState, useEffect } from "react"

const NavLinks = [
    { name: 'Who we serve', link: '#' },
    { name: 'Solution', link: '#' },
    { name: 'Resources', link: '#' },
    { name: 'About us', link: '#' },
    { name: 'Contact us', link: '#' },
]

const sideLinks = [
    { name: 'IND', link: '#' },
    { name: 'English', link: '#' },
]

export default function Navbar() {

    const [open, setOpen] = useState(false)
    const [isSticky, setIsSticky] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsSticky(true)
            } else {
                setIsSticky(false)
            }
        }

        window.addEventListener("scroll", handleScroll)

        return () => window.removeEventListener("scroll", handleScroll)
    }, [])

    return (
        <nav
            className={`w-full px-6 lg:pl-[76px] lg:pr-[40px] bg-white/90 transition-all duration-300 z-50
            ${isSticky ? "fixed top-0 left-0 shadow-md backdrop-blur-md" : "absolute top-0 left-0"}`}
        >

            <div className="flex items-center justify-between">

                <Image
                    src="/logo.webp"
                    alt="logo"
                    width={89}
                    height={89}
                    priority
                    className="w-[50px] h-auto md:w-[89px] lg:w-[70px] 2xl:w-[89px]"
                />

                {/* Desktop Navbar  */}
                <div className="hidden lg:flex gap-[60px] items-center">

                    <div className="flex gap-[30px] text-[#333333] font-bold text-[12px] xl:text-[14px] 2xl:text-[16px] uppercase">
                        {NavLinks.map((item, index) => (
                            <div key={index} className="flex cursor-pointer hover:underline">
                                {item.name}
                            </div>
                        ))}
                    </div>

                    <div className="flex gap-[35px] items-center">

                        <div className="text-[20px] xl:text-[26px] 2xl:text-[31px]">
                            <IoSearch />
                        </div>

                        <div className="flex gap-[30px] text-[#333333] font-bold text-[12px] xl:text-[14px] 2xl:text-[16px] uppercase">
                            {sideLinks.map((item, index) => (
                                <div key={index} className="flex gap-1 items-center cursor-pointer">
                                    <span>{item.name}</span>
                                    <FaCaretDown />
                                </div>
                            ))}
                        </div>

                    </div>

                </div>

                {/* Mobile Hamburger */}
                <div
                    className="lg:hidden text-xl md:text-2xl cursor-pointer"
                    onClick={() => setOpen(!open)}
                >
                    {open ? <HiX /> : <HiMenu />}
                </div>

            </div>

            {/* Mobile Menu */}
            {open && (
                <div className="lg:hidden mt-4 flex flex-col gap-6 border-t pt-4 pb-4">

                    {NavLinks.map((item, index) => (
                        <div key={index} className="font-bold uppercase text-[#333333] text-[12px] md:text-[14px] ">
                            {item.name}
                        </div>
                    ))}

                    <div className="flex items-center gap-6 mt-2 pb-4">

                        <IoSearch className="text-xl" />

                        {sideLinks.map((item, index) => (
                            <div key={index} className="flex items-center gap-1 font-bold uppercase text-[12px] md:text-[14px]">
                                {item.name}
                                <FaCaretDown />
                            </div>
                        ))}

                    </div>

                </div>
            )}

        </nav>
    )
}




// 'use client'

// import Image from "next/image"
// import { IoSearch } from "react-icons/io5"
// import { FaCaretDown } from "react-icons/fa"
// import { HiMenu, HiX } from "react-icons/hi"
// import { useState } from "react"

// const NavLinks = [
//     { name: 'Who we serve', link: '#' },
//     { name: 'Solution', link: '#' },
//     { name: 'Resources', link: '#' },
//     { name: 'About us', link: '#' },
//     { name: 'Contact us', link: '#' },
// ]

// const sideLinks = [
//     { name: 'IND', link: '#' },
//     { name: 'English', link: '#' },
// ]

// export default function Navbar() {

//     const [open, setOpen] = useState(false)

//     return (
//         <nav className="w-full px-6 lg:pl-[76px] lg:pr-[40px] bg-white/90">


//             <div className="flex items-center justify-between">


//                 <Image
//                     src="/logo.webp"
//                     alt="logo"
//                     width={89}
//                     height={89}
//                     priority
//                     className="w-[50px] h-auto md:w-[89px] lg:w-[70px] 2xl:w-[89px]"
//                 />

//                 {/* Desktop Navbar  */}
//                 <div className="hidden lg:flex gap-[60px] items-center">

//                     <div className="flex gap-[30px] text-[#333333] font-bold text-[12px] xl:text-[14px] 2xl:text-[16px] uppercase">
//                         {NavLinks.map((item, index) => (
//                             <div key={index} className="flex cursor-pointer hover:underline">
//                                 {item.name}
//                             </div>
//                         ))}
//                     </div>

//                     <div className="flex gap-[35px] items-center">

//                         <div className="text-[20px] xl:text-[26px] 2xl:text-[31px]">
//                             <IoSearch />
//                         </div>

//                         <div className="flex gap-[30px] text-[#333333] font-bold text-[12px] xl:text-[14px] 2xl:text-[16px] uppercase">
//                             {sideLinks.map((item, index) => (
//                                 <div key={index} className="flex gap-1 items-center cursor-pointer">
//                                     <span>{item.name}</span>
//                                     <FaCaretDown />
//                                 </div>
//                             ))}
//                         </div>

//                     </div>

//                 </div>

//                 {/* Mobile Hamburger */}
//                 <div
//                     className="lg:hidden text-xl md:text-2xl cursor-pointer"
//                     onClick={() => setOpen(!open)}
//                 >
//                     {open ? <HiX /> : <HiMenu />}
//                 </div>

//             </div>

//             {/* Mobile Menu */}
//             {open && (
//                 <div className="lg:hidden mt-4 flex flex-col gap-6 border-t pt-4 pb-4">

//                     {NavLinks.map((item, index) => (
//                         <div key={index} className="font-bold uppercase text-[#333333] text-[12px] md:text-[14px] ">
//                             {item.name}
//                         </div>
//                     ))}

//                     <div className="flex items-center gap-6 mt-2 pb-4">

//                         <IoSearch className="text-xl" />

//                         {sideLinks.map((item, index) => (
//                             <div key={index} className="flex items-center gap-1 font-bold uppercase text-[12px] md:text-[14px]">
//                                 {item.name}
//                                 <FaCaretDown />
//                             </div>
//                         ))}

//                     </div>

//                 </div>
//             )}

//         </nav>
//     )
// }