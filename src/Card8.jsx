function Card8() {
    return(
        <div className="flex bg-[#F6F5F0] items-center w-full gap-50 max-sm:gap-10 relative top-120 max-sm:top-50 max-sm:flex-col-reverse justify-center ">
            <div className="flex items-center justify-center gap-20 max-sm:gap-0 h-60 relative max-sm:flex-col-reverse left-13 max-sm:left-0">
                <img src="/instagram.png" alt="" className="w-70 max-sm:bottom-10 max-sm:relative" />
                <img src="/Container.svg" alt="" className="relative size-11 max-sm:right-35 " />
            </div>
            <div className="flex flex-col items-end justify-center relative right-12 max-sm:right-0">
                <p className="text-[#B0A27B] font-semibold text-[45px] flex gap-2 "><span className="text-[#242424] font-medium">ما</span>ایـنستـاگــرام</p>
                <p className="text-[#333333] text-[25px] font-semibold">@Coffeehouse_north</p>
            </div>
        </div>
    )
}
export default Card8