import { useState } from "react"

function Card3() {
    const Categoryy = [
        { id: 1, name: "جدیدترین محصولات", value: "tea" },
        { id: 2, name: "سیروپ ها", value: "acsesory" },
        { id: 3, name: "دریپ بک", value: "water" },
        { id: 4, name: "انواع پودریجات", value: "sirop" },
        { id: 5, name: "انواع قهوه", value: "coffee" }
    ]
    const Products = [
        { id: 1, img: "/img1.jpg", name: "دانه قهوه اسپرسو‌ دِیلی روپل", price: "350,000 تومان", newprice: "320,000 تومان", category: "coffee" },
        { id: 2, img: "/img2.jpg", name: "دانه قهوه اسپرسو‌ لِیدی روپل", price: "365,000 تومان", newprice: "350,000 تومان", category: "coffee" },
        { id: 3, img: "/img3.jpg", name: "دانه قهوه اسپرسو ویتالی (بن مانو )", price: "138,000 تومان", newprice: "128,000 تومان", category: "coffee" },
        { id: 4, img: "/img4.jpg", name: "دانه قهوه اسپرسو جیورنو بن مانو", price: "168,000 تومان", newprice: "148,000 تومان", category: "coffee" },
        { id: 5, img: "/mg1.jpg", name: "دانه قهوه اسپرسو‌ دِیلی روپل", price: "350,000 تومان", newprice: "320,000 تومان", category: "sirop" },
        { id: 6, img: "/mg2.jpg", name: "دانه قهوه اسپرسو‌ لِیدی روپل", price: "365,000 تومان", newprice: "350,000 تومان", category: "sirop" },
        { id: 7, img: "/mg3.jpg", name: "دانه قهوه اسپرسو ویتالی (بن مانو )", price: "138,000 تومان", newprice: "128,000 تومان", category: "sirop" },
        { id: 8, img: "/mg7.jpg", name: "دانه قهوه اسپرسو جیورنو بن مانو", price: "168,000 تومان", newprice: "148,000 تومان", category: "sirop" },
        { id: 9, img: "/mg4.png", name: "دانه قهوه اسپرسو‌ دِیلی روپل", price: "350,000 تومان", newprice: "320,000 تومان", category: "water" },
        { id: 10, img: "/mg5.jpg", name: "دانه قهوه اسپرسو‌ لِیدی روپل", price: "365,000 تومان", newprice: "350,000 تومان", category: "water" },
        { id: 11, img: "/mg6.png", name: "دانه قهوه اسپرسو ویتالی (بن مانو )", price: "138,000 تومان", newprice: "128,000 تومان", category: "water" },
        { id: 12, img: "/mg7.jpg", name: "دانه قهوه اسپرسو جیورنو بن مانو", price: "168,000 تومان", newprice: "148,000 تومان", category: "water" }
    ]
    const [Category, setCategory] = useState("coffee")
    const filteredProduct = Products.filter(item => item.category === Category)
    const btnhandler = (item) => {
        setCategory(item.value)
    }
    const filtered = Categoryy.filter(item => item.id > 2)
    return (
        <div className="flex flex-col bg-[#E2DFD3] w-full h-160 relative top-80 max-sm:h-240  items-center gap-3">
            <img src="/Group 2.svg" alt="" className="size-15 mt-5 " />
            <p className="font-semibold text-4xl text-[#4F2C19]">جدیدترین محصولات</p>
            <div className="flex w-45/100 justify-between">
                {Categoryy.map((item, index) => (
                    <button onClick={() => btnhandler(item)} key={index} className={`text-[#333333B2] max-sm:hidden font-semibold text-lg ${Category === item.value ? "border-b-2 border-[#B0A27B] text-black " : "border-none"}`}>{item.name}</button>
                ))}
                {filtered.map((item, index) => (
                    <button onClick={() => btnhandler(item)} key={index} className={`text-[#333333B2] hidden max-sm:flex font-semibold text-lg ${Category === item.value ? "border-b-2 border-[#B0A27B] text-black " : "border-none"}`}>{item.name}</button>
                ))}

            </div>

            <div className="flex w-9/10 max-sm:w-[70%] gap-6 relative top-5 max-sm:grid max-sm:grid-cols-2 max-sm:justify-items-center">
                {filteredProduct.map((item, index) => (
                    <div className="flex flex-col justify-center items-center gap-3" key={index}>
                        <img src={item.img} alt="" className="w-70 rounded-[5px]" />
                        <h1 className="text-[#333333] font-bold">{item.name}</h1>
                        <div className="flex gap-2">
                            <p className="font-bold text-[#B0A27B] ">{item.newprice}</p>
                            <p className="font-black text-[#BBBBBB]">{item.price}</p>
                        </div>
                        <button className="bg-[#7F6051] rounded-3xl font-medium text-[#FFFFFF] text-[12px] p-2 w-5/11 max-sm:w-7/11 flex justify-center items-center">افزودن به سبد خرید</button>
                    </div>
                ))}
            </div>
        </div>
    )
}
export default Card3