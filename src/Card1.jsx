function Card1() {
    const info = [
        { id: 1, name: "اکسسوری", number: "+۱۰۰" },
        { id: 2, name: "شعبه", number: "+۳" },
        { id: 3, name: "مشتری راضی", number: "+۱۰۰۰" },
        { id: 4, name: "نوع قهوه", number: "+۱۰۰" }
    ]
    return (
        <div className="w-full min-h-screen flex flex-col items-center bg-[#F6F5F0] ">
            <div className="flex flex-col items-center justify-between w-full gap-5">
                <img src="/Heading 1.svg" alt="" className="w-8/10 max-sm:w-12/10" />
                <p className="w-8/10 flex justify-center font-semibold max-sm:leading-[28px] ">بهترین و با کیفیت ترین قهوه ها و اکسسوری ها در خانه قهوه چالوس</p>
                <p className="text-[#FFFFFF] bg-[#B0A27B] rounded-3xl p-2 w-12/100 flex justify-center items-center max-sm:w-28/100 max-sm:text-[18px]  ">نمایش محصولات</p>
            </div>
            <div className="flex flex-col items-center relative w-full top-10">
                <img src="/4b1df033f43e7b23d1dcee26b0d8fbbed86a842a.png" alt="" className="relative z-3 w-5/10 " />
                <img src="/Vector (5).svg" alt="" className="absolute flex justify-center  mt-25 w-8/10  " />
                <div className="relative w-full bg-none flex justify-center items-center">
                    <img src="/image.png" alt="" className="absolute w-6/10 z-5 bg-[#E2DFD5] mt-10 rounded-[100px] max-sm:w-6/10 max-sm:h-75 max-sm:rounded-2xl max-sm:mt-60 " />
                </div>
                <div className="relative bg-none z-6 max-sm:grid max-sm:grid-cols-2  flex justify-around w-6/10 bottom-8  ">
                    {info.map((item, index) => (
                        <div key={index} className="flex flex-col items-center justify-center max-sm:mt-10">
                            <h1 className="font-bold text-7xl text-[#4F2C19] max-sm:text-6xl">{item.number}</h1>
                            <p className="text-2xl font-medium">{item.name}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
export default Card1






