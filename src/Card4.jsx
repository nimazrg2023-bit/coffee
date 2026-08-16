function Card4() {
    const Category = [
        { name: "Tamkins", img: "/mg1.jpg" },
        { name: "Bonmano", img: "/mg2.jpg" },
        { name: "Lemm", img: "/mg3.jpg" },
        { name: "Griffon", img: "/mg4.png" },
        { name: "Xav", img: "/mg5.jpg" },
        { name: "Hayk", img: "/mg6.png" },
        { name: "Alba", img: "/mg7.jpg" },
        { name: "Mont", img: "/mg8.png" }
    ]
    return (
        <div className="bg-[#F6F5F0] w-full flex flex-col justify-center items-center relative top-80 h-180">
            <img src="/Group 2.svg" alt="" className="size-15" />
            <h1 className="font-bold text-[#242424] text-4xl">قهوه ها بر اساس برند</h1>
            <img src="/Container.svg" alt="" className="relative left-80 size-11" />
            <p className="font-bold text-[#3D3D3D] relative bottom-7">بر اساس برند مورد علاقتان انتخاب کنید</p>
            <div className=" grid grid-cols-4 justify-items-center w-8/10 gap-10 ">
                {Category.map((item, index) => (
                    <div key={index} className="border-2 rounded-full h-35 w-4/10 border-[#AC988D] flex gap-10  flex-col items-center p-2">
                        <div className="flex flex-col justify-center items-center">
                            <img src={item.img} className="w-15 rounded-full flex justify-center" alt="" />
                            <p className="text-[#242424] font-bold relative top-5 flex justify-center">{item.name}</p>
                        </div>
                    </div>
                ))}
            </div>
            <img src="/Container.svg" className="relative right-95 top-10 size-11" alt="" />
        </div>
    )
}
export default Card4