function Card1() {
    return (
        <div className="w-full min-h-screen flex flex-col items-center bg-[#F6F5F0] ">
            <div className="flex flex-col items-center justify-between w-full gap-5">
                <img src="/Heading 1.svg" alt="" className="w-8/10" />
                <p className="w-8/10 flex justify-center font-semibold ">بهترین و با کیفیت ترین قهوه ها و اکسسوری ها در خانه قهوه چالوس</p>
                <p className="text-[#FFFFFF] bg-[#B0A27B] rounded-3xl p-2 w-12/100 flex justify-center items-center  ">نمایش محصولات</p>
            </div>
            <div className="flex flex-col items-center relative w-full top-10">
                <img src="/4b1df033f43e7b23d1dcee26b0d8fbbed86a842a.png" alt="" className="relative z-3 w-5/10 " />
                <img src="/Vector (5).svg" alt="" className="absolute flex justify-center  mt-25 w-8/10  " />
                <div className="relative w-full bg-none flex justify-center items-center">
                    <img src="/image.png" alt="" className="absolute w-6/10 z-5 bg-[#E2DFD5] mt-10 rounded-[100px] " />
                </div>
                <div className="relative bg-none z-6  flex justify-center w-6/10 bottom-8  ">
                    <div className="flex justify-center gap-15 items-center w-40/100">
                        <div className="flex flex-col items-center justify-center">
                            <h1 className="font-bold text-7xl text-[#4F2C19]">+۱۰۰</h1>
                            <p className="text-2xl font-medium">اکسسوری</p>
                        </div>
                        <div>
                            <h1 className="font-bold text-7xl text-[#4F2C19]" >+۳</h1>
                            <p className="text-2xl font-medium">شعبه</p>
                        </div>
                    </div>
                    <div className="flex justify-center gap-15 items-center w-5/10">
                        <div className="flex flex-col items-center justify-center">
                            <h1 className="font-bold text-7xl text-[#4F2C19]">+۱۰۰۰</h1>
                            <p className="text-2xl font-medium">مشتری راضی</p>
                        </div>
                        <div>
                            <h1 className="font-bold text-7xl text-[#4F2C19]">+۱۰۰</h1>
                            <p className="text-2xl font-medium">نوع قهوه</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Card1






