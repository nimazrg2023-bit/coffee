import { useEffect } from "react"
import { useState } from "react"

function Formm() {
  const [user, setUser] = useState("Nima")
  const [password, setPassword] = useState("12345")
  const [U, setU] = useState()
  const [P, setP] = useState()
  const userHandler = (e) => {
    setU(e.target.value)
  }
  const passwordHandler = (e) => {
    setP(e.target.value)
  }
  const buttonHandler = () => {
    if (U == user && P == password) {
      console.log(U, P, "True");
      setresult("your loged in")
    } else {
      console.log(U, P, "False");
      setresult("password or username is wrong")
    }
  }
  const [Api, setApi] = useState([])
  const [result, setresult] = useState()
  return (
    <div className="min-h-screen bg-[#f6f2ec] px-6 py-10 text-[#3b2418]">

      <div className="mx-auto max-w-md rounded-3xl bg-[#fffaf3] p-8 shadow-xl">

        <h1 className="mb-2 text-center font-serif text-4xl font-bold text-[#3b2418]">
          Welcome Back
        </h1>
        <div className="space-y-4">

          <input
            className="w-full rounded-xl border border-[#d8c5b5] bg-[#fdf8f2] px-4 py-3 text-[#3b2418] outline-none transition placeholder:text-[#a58b77] focus:border-[#8b5e3c] focus:ring-2 focus:ring-[#c8a27a]"
            type="text"
            placeholder="Write your username"
            onChange={(e) => userHandler(e)}
          />

          <input
            className="w-full rounded-xl border border-[#d8c5b5] bg-[#fdf8f2] px-4 py-3 text-[#3b2418] outline-none transition placeholder:text-[#a58b77] focus:border-[#8b5e3c] focus:ring-2 focus:ring-[#c8a27a]"
            type="password"
            placeholder="Write your password"
            onChange={(e) => passwordHandler(e)}
          />

          {result && (
            <p className="text-center text-sm font-medium text-[#a34b32]">
              {result}
            </p>
          )}

          <button
            className="w-full rounded-xl bg-[#6f4e37] py-3 font-semibold text-white shadow-md transition duration-200 hover:bg-[#543a29] hover:shadow-lg active:scale-[0.98]"
            onClick={buttonHandler}
          >
            Login
          </button>

        </div>
      </div>

      <div className="mx-auto mt-12 max-w-5xl">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {(Api.filter(item => item.id < 6)).map((item, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-[#e0d0c0] bg-[#fffaf3] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <h1 className="font-serif text-xl font-bold text-[#3b2418] transition group-hover:text-[#6f4e37]">
                {item.title}
              </h1>
            </div>
          ))}

        </div>
      </div>

    </div>
  )
}
export default Formm