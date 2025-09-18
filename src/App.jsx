import "./App.css";
import logo from "./assets/Group.svg";
import main from "./assets/main.png";

function App() {
  return (
    <div className="flex flex-col justify-between w-screen h-screen bg-[#212529]">
      <div className="nav w-[100vw] h-[20vh] pt-[10px] pb-[10px] flex justify-around items-center bg-[#212529]">
        <div className="flex flex-col items-center justify-center">
          <img src={logo} className="h-3 w-3"></img>
          <p className="text-[4px] text-white">ABC Painters</p>
        </div>
        <div className="flex w-[50vw] justify-between items-center">
          <div className=" text-white">Home</div>
          <div className=" text-white">Services</div>
          <div className=" text-white">Contact Us</div>
          <div className=" text-white">About Us</div>
        </div>
        <div className="toggle w-8 h-3 rounded-2xl flex flex-row justify-between items-center  bg-gray-700">
          <div className="rounded-full h-3 w-3 bg-white">D</div>
          <div>L</div>
        </div>
      </div>
      <div className="w-[100vw] h-[2px] bg-white"></div>
      <div className="bg-[#212529] w-[100vw] h-[3vh]"></div>
      <div className="image">
        <img src={main} className="w-screen h-[35vh]"></img>
      </div>
      <div className="w-screen justify-center flex flex-row bg-[#212529] m-[10px]">
        <div className="slider h-[20px] w-[25vw] flex flex-row gap-10">
          <div>
            <img src={main} className="bend -rotate-y-[60deg]" />
          </div>
          <div>
            <img src={main} className="bend -rotate-y-[40deg]" />
          </div>
          <div>
            <img src={main} className="bend -rotate-y-[20deg]" />
          </div>
          <div>
            <img src={main} className="bend" />
          </div>
          <div>
            <img src={main} className="bend rotate-y-[20deg]" />
          </div>
          <div>
            <img src={main} className="bend rotate-y-[40deg]" />
          </div>
          <div>
            <img src={main} className="bend rotate-y-[60deg]" />
          </div>
        </div>
      </div>
      <div className="images flex justify-around bg-[#212529] m-5">
        <div className="flex flex-col justify-start items-center gap-[5px]">
          <img src={main} className="w-[25vw] rounded-b-md"></img>
          <p className="text-white">Residential Painting</p>
        </div>
        <div className="flex flex-col justify-start gap-[5px] items-center">
          <img src={main} className="w-[25vw] rounded-b-md"></img>
          <p className="text-white">Commercial Painting</p>
        </div>
      </div>
      <div className="footer">
        <div className="flex flex-col w-[100vw] bg-gray-700 h-[454px]">
          <div>Why Choose Us?</div>
          <div className="flex flex-row justify-around">
            <div className="text-wrap rounded-4xl h-[248px] text-white text-4xl flex justify-center items-center w-1/4 bg-black p-5">
              Environment Freindly
            </div>
            <div className="text-wrap rounded-4xl h-[248px] text-white text-4xl flex justify-center items-center w-1/4 bg-black p-5">
              Free Estimates
            </div>
            <div className="text-wrap rounded-4xl h-[248px] text-white text-4xl flex justify-center items-center w-1/4 bg-black p-5">
              Guaranteed Customer Satisfaction
            </div>
          </div>
        </div>
      </div>
      <div className="bg-black w-[100vw] h-[5vh]"></div>
      <div className="actualfooter h-[247px] pt-[100px] pb-[100px] w-[100vw] pl-3.5 pr-3.5 flex flex-row justify-between">
        <p>2020 - 2025 ABC Printers</p>
        <p>Created and buily by blehblehbleh</p>
      </div>
    </div>
  );
}

export default App;
