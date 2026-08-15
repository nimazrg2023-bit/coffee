function Card8() {
    return(
        <div className="flex bg-[#F6F5F0] items-center w-full gap-50 relative top-120 justify-center ">
            <div className="flex items-center justify-center gap-20 h-60 relative left-13">
                <img src="/instagram.png" alt="" className="w-70" />
                <img src="/Container.svg" alt="" className="relative size-11 top-20" />
            </div>
            <div className="flex flex-col items-end justify-center relative right-12">
                <p className="text-[#B0A27B] font-semibold text-[45px] flex gap-2 "><span className="text-[#242424] font-medium">ما</span>ایـنستـاگــرام</p>
                <p className="text-[#333333] text-[25px] font-semibold">@Coffeehouse_north</p>
            </div>
        </div>
    )
}
export default Card8