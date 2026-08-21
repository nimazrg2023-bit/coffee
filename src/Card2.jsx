function Card2() {
    const Category = [
        { name: "اکسسوری", img: "/image2.jpg" },
        { name: "سیروپ", img: "/image3.jpg" },
        { name: "دریپ بک", img: "/image4.jpg" },
        { name: "پودریجات", img: "/image5.png" },
        { name: "دانه قهوه", img: "/image6.png" }

    ]
    return (
        <div className="relative top-30 flex flex-col justify-center items-center bg-[#F6F5F0] w-full ">
            <div className="flex flex-col justify-center items-center">
                <img src="/Group 1.svg" alt="" className="size-15 relative bottom-5" />
                <hr className=" bg-gray-200 h-[1px] z-0 border-none absolute w-8/10" />
                <h1 className="relative z-2 bottom-5 bg-[#F6F5F0] w-80 flex justify-center items-center font-bold text-4xl "> دسته بندی محصولات</h1>
                <p className="font-bold max-sm:flex max-sm:flex-col max-sm:items-center">بهترین و باکیفیت ترین برند ها ، چون شما لایق <span>بهترین ها هستید</span></p>
            </div>
            <div className="flex w-7/10 gap-5 relative top-10 max-sm:flex max-sm:flex-col max-sm:items-center ">
                {Category.map((item, index) => (
                    <div key={index} className="bg-[#E2DFD5] rounded-4xl w-30/100 h-17 flex justify-center gap-2 items-center max-sm:w-9/10 max-sm:justify-between max-sm:pr-5  ">
                        <img src="/Icon (1).svg" alt="" className="hidden max-sm:flex max-sm:relative max-sm:left-5" />
                        <div className="flex max-sm:gap-5 max-sm:justify-center max-sm:items-center ">
                            <p className="font-bold max-sm:text-2xl text-3xl max-sm:w-30 max-sm:text-right">{item.name}</p>
                            <img src={item.img} className="rounded-full size-10" alt="" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Card2