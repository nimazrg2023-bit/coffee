import { NavLink } from "react-router-dom"

function Footer() {
    const Address = [
        { title: ":ساعت کاری", main: "8 صبح الی 11 شب", img: "/Background.png" },
        { title: "آدرس", main: "جاده چالوس ، رشت ، رادیو دریا 2", img: "/Background (1).png" },
        { title: "تلفن تماس", main: "۰۹۱۲۱۲۳۴۵۶۷۸", img: "/Background (2).png" }
    ]
    return (
        <div className="relative flex flex-col justify-center items-center max-sm:top-46  top-120 bg-[#333333] w-full gap-13 ">
            <div className="flex w-7/10 justify-between max-sm:flex-col max-sm:gap-10 max-sm:items-end mt-7">
                {Address.map((item, index) => (
                    <div key={index} className="flex justify-center items-center gap-2 ">
                        <div className="flex flex-col items-end">
                            <p className="text-[#FFFFFF] font-semibold text-[22px]">{item.title}</p>
                            <p className="font-medium text-[#A1A1A1] text-[18px]">{item.main}</p>
                        </div>
                        <img className="w-13" src={item.img} alt="" />
                    </div>
                ))}
            </div>
            <hr className="w-85/100 h-[1px] bg-[#525252] border-none" />
            <div className="w-73/100 flex max-sm:flex-col-reverse max-sm:items-center gap-10 justify-between">
                <div className="flex gap-1">
                    <img src="/Link.png" alt="" className="size-10" />
                    <img src="/Link (2).png" alt="" className="size-10" />
                    <img src="/Link (3).png" alt="" className="size-10" />
                </div>
                <div className="flex gap-10  text-[#FFFFFF] ">
                    <NavLink className=" flex justify-center items-center font-font-medium text-xs  text-[#FFFFFF]" to={"/Kj"}>تماس با ما</NavLink>
                    <NavLink className="border-solid  flex justify-center items-center font-font-medium text-xs  text-[#FFFFFF]" to={"/Test1"}>درباره ما</NavLink>
                    <NavLink className="border-solid flex justify-around items-center font-font-medium text-xs gap-3 text-[#FFFFFF] " to={"/Test2"}><img src="/Symbol.svg" alt="" />محصولات</NavLink>
                </div>
                <NavLink to={"/"}>
                    <img src="/Logo.svg (1).svg" alt="" className="w-40" />
                </NavLink>
            </div>
            <div className="w-full items-center flex  justify-center relative bottom-8">
                <button onClick={() => {
                    window.scrollTo({ top: 0, behavior: "smooth" })
                }} className="bg-[#FFFFFF] rounded-full  p-2 size-10 flex justify-center items-center fixed bottom-5 left-5 mt-7">
                    <img src="/Vector (7).svg" alt="" />
                </button>
                <img src="/etebar.png" alt="" className="w-13 relative right-75" />
                <p className="relative left-65 max-sm:left-0 max-sm:w-60 max-sm:text-center text-[#A1A1A1] font-medium text-[15px]">تمام حقوق این سایت متعلق به خانه قهوه چالوس میباشد</p>
            </div>
        </div>
    )

}
export default Footer