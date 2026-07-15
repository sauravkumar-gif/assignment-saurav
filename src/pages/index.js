import CarSpecs from "@/components/CarSpecs";
import Header from "@/components/common/Header";
import SidebarLeftMenu from "@/components/common/SidebarLeftMenu";
import SidebarRightMenu from "@/components/common/SidebarRightMenu";
import UpperRightSideButtons from "@/components/common/UpperRightSideButtons";

import Roadmap from "@/components/RoadMap";

export default function Home() {
  return (
    <div className='w-full px-[27px] flex flex-col'>
      <section className="banner-section">
       <div className="absolute top-[40%] left-[3%]">
         <SidebarLeftMenu/>
       </div>
         <div className="absolute top-[40%] right-[3%]">
         <SidebarRightMenu/>
       </div>
        <Header />
        <div className="flex justify-center mb-3 lg:mb-0 lg:justify-end gap-3">
          <UpperRightSideButtons/>
        </div>
        {/* buttons */}
        <div className="flex gap-3 items-center justify-end">
          <div className="w-fit flex gap-2 items-center"></div>
        </div>
      <div className="w-full flex flex-col lg:flex-row justify-center">
          <div className="banner-inner-content w-full flex flex-col gap-[30px] justify-center items-center">
          {/* Text */}
          <div className="flex flex-col gap-[10px] justify-center w-full text-center">
            <h1 className="text-[60px] font-normal italic dark:text-[#fff] text-[#000] leading-none">Engineered for <span className="text-[#C40504]">passion</span></h1>
            <p className="text-[18px] dark:text-[#fff] text-[#000] font-normal">Precision. Power. Performance</p>
          </div>
          <div className="banner-center-content flex justify-center">
        <CarSpecs/>
          </div>
       
        </div>
      </div>
     
      </section>
       <Roadmap/>
    </div>
  );
}
