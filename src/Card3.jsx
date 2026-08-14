function Card3() {
    return (
        <div className="flex flex-col bg-[#E2DFD3] w-full h-160 relative top-80  items-center gap-3">
            <img src="/Group 2.svg" alt="" className="size-15 mt-5 " />
            <p className="font-semibold text-4xl text-[#4F2C19]">جدیدترین محصولات</p>
            <div className="flex w-45/100 justify-between">
                <p className="text-[#333333B2] font-semibold text-lg">انواع اکسسوری</p>
                <p className="text-[#333333B2] font-semibold text-lg">سیروپ ها</p>
                <p className="text-[#333333B2] font-semibold text-lg">دریپ بک</p>
                <p className="text-[#333333B2] font-semibold text-lg">انواع پودریجات</p>
                <p className="text-[#333333B2] font-semibold text-lg">انواع قهوه</p>
            </div>
            <div className="flex w-9/10 gap-6 relative top-5">
                <div className="flex w-5/10 gap-6">
                    <div className="flex flex-col justify-center items-center gap-3">
                        <img src="/img1.jpg" alt="" className="w-70 rounded-[5px]"/>
                        <h1 className="text-[#333333] font-bold">دانه قهوه اسپرسو‌ دِیلی روپل</h1>
                        <div className="flex gap-2">
                            <p className="font-bold text-[#B0A27B] ">320,000 تومان</p>
                            <p className="font-black text-[#BBBBBB]">350,000 تومان</p>
                        </div>
                        <button className="bg-[#7F6051] rounded-3xl font-medium text-[#FFFFFF] text-[12px] p-2 w-5/11 flex justify-center items-center">افزودن به سبد خرید</button>
                    </div>
                    <div className="flex flex-col justify-center items-center gap-3">
                        <img src="/img2.jpg" alt="" className="w-70 rounded-[5px]"/>
                        <h1 className="text-[#333333] font-bold">دانه قهوه اسپرسو‌ لِیدی روپل</h1>
                        <div className="flex gap-2">
                            <p className="font-bold text-[#B0A27B] ">350,000 تومان</p>
                            <p className="font-black text-[#BBBBBB]">365,000 تومان</p>
                        </div>
                        <button className="bg-[#7F6051] rounded-3xl font-medium text-[#FFFFFF] text-[12px] p-2 w-5/11 flex justify-center items-center">افزودن به سبد خرید</button>
                    </div>
                </div>
                <div className="flex w-5/10 gap-6">
                    <div className="flex flex-col justify-center items-center gap-3">
                        <img src="/img3.jpg" alt="" className="w-70 rounded-[5px]"/>
                        <h1 className="text-[#333333] font-bold">دانه قهوه اسپرسو ویتالی (بن مانو )</h1>
                        <div className="flex gap-2">
                            <p className="font-bold text-[#B0A27B] ">128,000 تومان</p>
                            <p className="font-black text-[#BBBBBB]">138,000 تومان</p>
                        </div>
                        <button className="bg-[#7F6051] rounded-3xl font-medium text-[#FFFFFF] text-[12px] p-2 w-5/11 flex justify-center items-center">افزودن به سبد خرید</button>
                    </div>
                    <div className="flex flex-col justify-center items-center gap-3">
                        <img src="/img4.jpg" alt="" className="w-70 rounded-[5px]"/>
                        <h1 className="text-[#333333] font-bold">دانه قهوه اسپرسو جیورنو بن مانو</h1>
                        <div className="flex gap-2">
                            <p className="font-bold text-[#B0A27B] ">148,000 تومان</p>
                            <p className="font-black text-[#BBBBBB]">168,000 تومان</p>
                        </div>
                        <button className="bg-[#7F6051] rounded-3xl font-medium text-[#FFFFFF] text-[12px] p-2 w-5/11 flex justify-center items-center">افزودن به سبد خرید</button>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Card3