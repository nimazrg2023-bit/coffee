function Card7() {
    const study = [
        { id: 1, title: "چگونه قهوه خانگی درست کنیم؟", main: "راهنمای کامل آموزش درست کردن قهوه در خانه مقدمه:قهوه‌ی یکی از محبوب‌ترین نوشیدنی‌های دنیاست و بسیاری از افراد لذت می‌برند", img: "/Link.svg" },
        { id: 2, title: "خواص قهوه ، انرژی زا و آنتی اکسیدان", main: "“کشف خواص قهوه: از انرژی دهنده تا آنتی‌اکسیدان قوی” مقدمه:قهوه، یکی از محبوب‌ترین نوشیدنی‌های جهان است که علاوه بر طعم", img: "/Link (1).svg" },
        { id: 3, title: "آشنایی با انواع مختلف قهوه ", main: "مقدمه:قهوه، یکی از محبوب‌ترین نوشیدنی‌های جهان، با طعم و عطر خاص خود، انواع متعددی دارد. هر نوع قهوه دارای مشخصات", img: "/Link (2).svg" }
    ]
    const filtered = study.filter(item => item.id > 2)
    return (
        <div className="bg-[#E2DFD3] flex flex-col  w-full relative top-110 justify-center items-center max-sm:top-30  ">
            <img src="/Group 1.svg" alt="" className="size-15 mt-5" />
            <img src="/Container.svg" alt="" className="size-11 relative right-80 bottom-12" />
            <hr className="relative z-1 h-[1px] border-none bg-[#0000001B] w-8/10 bottom-5  " />
            <h1 className="bg-[#E2DFD3] font-bold text-[36px] relative z-2 bottom-12 w-60 flex justify-center items-center ">مقالات آموزشی</h1>
            <p className="text-[#3D3D3D] font-medium relative bottom-10 ">مقالات و آموزش های خانه قهوه چالـــوس</p>
            <img src="/Container.svg" alt="" className="size-11 relative left-80 bottom-18" />
            <div className="flex w-8/10 relative bottom-10 gap-6 rounded-2xl ">
                {study.map((item, index) => (
                    <div key={index} className="bg-[#EBEBDC] rounded-2xl h-100 flex flex-col items-center max-sm:hidden   ">
                        <img src={item.img} alt="" className="rounded-t-2xl w-100 " />
                        <div className="flex flex-col items-end p-2 relative right-2 gap-5">
                            <h1 className="font-bold text-[#242424] text-[21px]">{item.title}</h1>
                            <p className="text-[#777777] font-medium text-right">{item.main}</p>
                            <button className="text-[#B0A27B] font-bold flex justify-center items-center gap-0.5">  « <span>ادامه مطلب</span></button>
                        </div>
                    </div>
                ))}
                {filtered.map((item, index) => (
                    <div key={index} className="bg-[#EBEBDC] rounded-2xl h-100  flex-col items-center max-sm:flex hidden max-sm:h-120   ">
                        <img src={item.img} alt="" className="rounded-t-2xl w-full " />
                        <div className="flex flex-col items-end p-2 relative right-2 gap-5">
                            <h1 className="font-bold text-[#242424] text-[21px]">{item.title}</h1>
                            <p className="text-[#777777] font-medium text-right">{item.main}</p>
                            <button className="text-[#B0A27B] font-bold flex justify-center items-center gap-0.5">  « <span>ادامه مطلب</span></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Card7