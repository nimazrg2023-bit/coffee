import { NavLink } from "react-router-dom";
function Header() {
    return (
        <div className="w-9/10 flex justify-between items-center bg-[#F6F5F0] pb-5 ">
            <div className="flex w-1/3 justify-center gap-3 items-center max-sm:hidden ">
                <NavLink className="flex bg-[#B0A27B] w-20/100 h-7 rounded-4xl " to={"/Test3"}>
                    <p className="relative z-2 bg-[#FFFF] size-4/10 w-17/100 rounded-4xl flex justify-center items-center text-[#B0A27B] ">۰</p>
                    <p className="w-8/10 flex items-center justify-between text-[#FFFF] text-xs">
                        <span>نومان</span> ۰
                        <img src="/Vector (2).svg" alt="" className="size-4 relative right-1" />
                    </p>
                </NavLink>
                <NavLink className="flex justify-center gap-3 items-center h-7  w-3/10 border border-gray-300 border-solid rounded-3xl bg-[#F6F5F0] p-1" to={"/Form"}>
                    <p className="text-xs font-semibold ">ورود/ثبت نام</p>
                    <img src="/Vector (3).svg" alt="" className="size-4" />
                </NavLink>
                <img src="/Border.svg" alt="" className="h-7 font-semibold" />
            </div>
            <div className="flex w-2/5 items-center justify-between relative max-sm:w-full max-sm:mt-7 ">
                <NavLink className="w-1/5 max-sm:w-1/100 flex justify-center items-center font-semibold text-xs max-sm:hidden" to={"/Kj"}>تماس با ما</NavLink>
                <NavLink className="border-l border-gray-300 border-solid w-1/5 max-sm:w-1/100 flex justify-center items-center font-semibold text-xs max-sm:hidden" to={"/Test1"}>درباره ما</NavLink>
                <NavLink className="border-l border-gray-300 border-solid w-1/5 max-sm:w-1/100 flex justify-around items-center font-semibold text-xs max-sm:hidden " to={"/Test2"}><img src="/Vector (4).svg" alt="" />محصولات</NavLink>
                <div className="max-sm:flex max-sm:relative max-sm:w-full justify-between  ">
                    <img src="/Container (1).svg" alt="" className="hidden max-sm:flex" />
                    <NavLink to={"/"}>
                        <img src="/Logo.svg.svg" alt="" className="max-sm:w-35 " />
                    </NavLink>
                    <img src="/Icon.svg" alt="" className="hidden max-sm:flex" />
                </div>
            </div>
        </div>
    )
}
export default Header