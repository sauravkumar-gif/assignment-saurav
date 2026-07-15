


import banner_center_img from "@/assets/images/car_img.png"
export default function CarSpecs() {
  const specs = {
    left: [
      {
        value: "352",
        label: "Top Speed",
      },
      {
        value: "620",
        label: "Power (HP)",
      },
      {
        value: "780",
        label: "Torque",
      },
    ],

    right: [
      {
        value: "3.2 Sec",
        label: "0-100 KM/H",
      },
      {
        value: "2,450 KM",
        label: "Oil Change",
      },
      {
        value: "520 KM",
        label: "Range",
      },
    ],
  };

  return (
<section className="w-full flex flex-col lg:flex-row  justify-center items-center lg:items-start gap-[30px]">

  {/* Left Side */}
  <div className="flex flex-col gap-10">
    {specs.left.map((item, index) => (
      <div
        key={index}
        className={`
          text-right
          ${index === 0 ? "mb-0" : ""}
          ${index === 1 ? "lg:ml-6" : ""}
          ${index === 2 ? "ml-0" : ""}
        `}
      >
        <h6 className="text-[25px] font-bold dark:text-[#fff] text-[#000] leading-none text-nowrap">
          {item.value}
        </h6>
        <p className="text-[14px] dark:text-[#FFFFFF80] text-[#000]">
          {item.label}
        </p>
      </div>
    ))}
  </div>

  {/* Center Image */}

<div class="center-img-wrapper">
  <div class="center-img">
  <img
      src={banner_center_img.src}
      alt="Car"
      className="w-full h-full rounded-full"
    />
  </div>
</div>

  {/* Right Side */}
  <div className="flex flex-col gap-10">
    {specs.right.map((item, index) => (
      <div
        key={index}
        className={`
          text-left
                 ${index === 0 ? "mb-0" : ""}
          ${index === 1 ? "lg:ml-6" : ""}
          ${index === 2 ? "ml-0" : ""}
        `}
      >
        <h6 className="text-[25px] font-bold dark:text-[#fff] text-[#000] leading-none text-nowrap">
          {item.value}
        </h6>
        <p className="text-[14px] dark:text-[#FFFFFF80] text-[#000]">
          {item.label}
        </p>
      </div>
    ))}
  </div>

</section>
  );
}