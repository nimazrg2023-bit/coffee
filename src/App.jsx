
import { Route, Routes } from "react-router-dom";
import Header from "./Header";
import Kj from "./kj";
import Test1 from "./test1";
import Test2 from "./test2";
import Layout from "./Layout";
import Home from "./Home";
import Test3 from "./Test3";
import Formm from "./Form";

function App() {
  return (
    <>
      <div className="size-full h-1900 flex flex-col  items-center bg-[#F6F5F0] max-sm:overflow-hidden ">
        <Layout>
          <Routes>
            <Route index element={<Home />} />
            <Route path="/Kj" element={<Kj />} />
            <Route path="/Test1" element={<Test1 />} />
            <Route path="/Test2" element={<Test2 />} />
            <Route path="/Test3" element={<Test3 />} />
            <Route path="/Form" element={<Formm />} />
            <Route path="*" element={<h1>notfond</h1>} />
          </Routes>
        </Layout>
      </div>
    </>
  )
}
export default App