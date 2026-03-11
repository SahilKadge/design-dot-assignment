import { CgArrowLongRight } from "react-icons/cg";

interface CustomButtonProps {
  onClick?: () => void;
  className?: string;
  isArrow?: boolean;
  background?: string;
  text? : string;
}

export function CustomButton({ onClick, className = "", isArrow = true, background, text  }: CustomButtonProps) {
  return (
    <div className={`inline-block rounded-[6px] overflow-hidden ${className}`}>
      <button
        onClick={onClick}
        className={`${background ? background : 'bg-[#FF7A00]'} w-fit h-fit lg:h-[49px] lg:w-[206px] px-6 py-2 lg:py-0 lg:pr-10 flex items-center justify-center lg:justify-start gap-4 font-semibold font-poppins
        text-[8px] md:text-[12px] text-[#1B1B1B] 
        lg:[clip-path:polygon(0_0,82%_0,100%_100%,92%_100%,0_100%)]
        hover:opacity-90 active:scale-95 transition-all`}
      >
        {isArrow ? <CgArrowLongRight className="text-[20px]" /> : null}
        <span>{text ? text : 'LETS CONNECT' }</span>
      </button>
    </div>
  );
}