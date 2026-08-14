function Card2() {
    return(
        <div className="relative top-30 flex flex-col justify-center items-center bg-[#F6F5F0] w-full ">
            <div className="flex flex-col justify-center items-center">
                <img src="/Group 1.svg" alt="" className="size-15 relative bottom-5" />
                <hr className=" bg-gray-200 h-[1px] z-0 border-none absolute w-8/10" />
                <h1 className="relative z-2 bottom-5 bg-[#F6F5F0] w-80 flex justify-center items-center font-bold text-4xl "> دسته بندی محصولات</h1>
                <p className="font-bold">بهترین و باکیفیت ترین برند ها ، چون شما لایق بهترین ها هستید</p>
            </div>
            <div className="flex w-7/10 gap-5 relative top-10 ">
                <div className="bg-[#E2DFD5] rounded-4xl w-30/100 h-17 flex justify-center gap-2 items-center">
                    <p className="font-bold text-3xl">اکسسوری</p>
                    <img src="/image2.jpg" className="rounded-full size-10" alt="" />
                </div>
                <div className="bg-[#E2DFD5] rounded-4xl w-30/100 h-17 flex justify-center gap-2 items-center">
                    <p className="font-bold text-3xl">سیروپ</p>
                    <img src="/image3.jpg" className="rounded-full size-10" alt="" />
                </div>
                <div className="bg-[#E2DFD5] rounded-4xl w-30/100 h-17 flex justify-center gap-2 items-center">
                    <p className="font-bold text-3xl">دریپ بک</p>
                    <img src="/image4.jpg" className="rounded-full size-10" alt="" />
                </div>
                <div className="bg-[#E2DFD5] rounded-4xl w-30/100 h-17 flex justify-center gap-2 items-center">
                    <p className="font-bold text-3xl">پودریجات</p>
                    <img src="/image5.png" className="rounded-full size-10" alt="" />
                </div>
                <div className="bg-[#E2DFD5] rounded-4xl w-30/100 h-17 flex justify-center gap-2 items-center">
                    <p className="font-bold text-3xl">دانه قهوه</p>
                    <img src="/image6.png" className="rounded-full size-10" alt="" />
                </div>
            </div>
        </div>
    )
}
export default Card2