function Card7() {
    return (
        <div className="bg-[#E2DFD3] flex flex-col  w-full relative top-110 justify-center items-center ">
            <img src="/Group 1.svg" alt="" className="size-15 mt-5" />
            <img src="/Container.svg" alt="" className="size-11 relative right-80 bottom-12" />
            <hr className="relative z-1 h-[1px] border-none bg-[#0000001B] w-8/10 bottom-5  " />
            <h1 className="bg-[#E2DFD3] font-bold text-[36px] relative z-2 bottom-12 w-60 flex justify-center items-center ">مقالات آموزشی</h1>
            <p className="text-[#3D3D3D] font-medium relative bottom-10 ">مقالات و آموزش های خانه قهوه چالـــوس</p>
            <img src="/Container.svg" alt="" className="size-11 relative left-80 bottom-18" />
            <div className="flex w-8/10 relative bottom-10 gap-6 rounded-2xl ">
                <div className="bg-[#EBEBDC] rounded-2xl h-100 flex flex-col items-center   "> 
                    <img src="/Link.svg" alt="" className="rounded-t-2xl w-100 " />
                    <div className="flex flex-col items-end p-2 relative right-2 gap-5">
                        <h1 className="font-bold text-[#242424] text-[21px]">چگونه قهوه خانگی درست کنیم؟</h1>
                        <p className="text-[#777777] font-medium text-right">راهنمای کامل آموزش درست کردن قهوه در خانه مقدمه:قهوه‌ی یکی از محبوب‌ترین نوشیدنی‌های دنیاست و بسیاری از افراد لذت می‌برند</p>
                        <button className="text-[#B0A27B] font-bold flex justify-center items-center gap-0.5">  « <span>ادامه مطلب</span></button>
                    </div>
                </div>
                <div className="bg-[#EBEBDC] rounded-2xl h-100 flex flex-col items-center   ">
                    <img src="/Link (1).svg" alt="" className="rounded-t-2xl w-100 " />
                    <div className="flex flex-col items-end p-2 relative right-2 gap-5">
                        <h1 className="font-bold text-[#242424] text-[21px]">خواص قهوه ، انرژی زا و آنتی اکسیدان</h1>
                        <p className="text-[#777777] font-medium text-right">“کشف خواص قهوه: از انرژی دهنده تا آنتی‌اکسیدان قوی” مقدمه:قهوه، یکی از محبوب‌ترین نوشیدنی‌های جهان است که علاوه بر طعم</p>
                        <button className="text-[#B0A27B] font-bold flex justify-center items-center gap-0.5">  « <span>ادامه مطلب</span></button>
                    </div>
                </div>
                <div className="bg-[#EBEBDC] rounded-2xl h-100 flex flex-col items-center   ">
                    <img src="/Link (2).svg" alt="" className="rounded-t-2xl w-100 " />
                    <div className="flex flex-col items-end p-2 relative right-2 gap-5">
                        <h1 className="font-bold text-[#242424] text-[21px]">آشنایی با انواع مختلف قهوه</h1>
                        <p className="text-[#777777] font-medium text-right">مقدمه:قهوه، یکی از محبوب‌ترین نوشیدنی‌های جهان، با طعم و عطر خاص خود، انواع متعددی دارد. هر نوع قهوه دارای مشخصات</p>
                        <button className="text-[#B0A27B] font-bold flex justify-center items-center gap-0.5">  « <span>ادامه مطلب</span></button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Card7