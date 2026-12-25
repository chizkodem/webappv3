import ImageSlider from "./ImageSlider";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  AtomicPowerIcon,
  Calendar02Icon,
  CheckCheckIcon,
  CheeseIcon,
  CopyIcon,
} from "@hugeicons/core-free-icons";
import { useNavigate } from "react-router-dom";
import LazyImage from "./LazyImage";
import { useState } from "react";
import "../css/extras.css";
import basicSettingsImage from "../assets/codmbasicsettings.png";
import hudImage from "../assets/hud.png";
import rotationModeImage from "../assets/rotation-mode.png";
import cameraFiringImage from "../assets/camera-firing-sensitivity.png";
import gyroCameraFiringImage from "../assets/gyro-camera-firing-sensitivity.png";

const Extras = ({ selectedTab, metaGunData, someData }) => {
  const navigate = useNavigate();
  const guns = metaGunData;
  const [selectedSettings, setSelectedSettings] = useState("basic");
  const [copied, setCopied] = useState(false);

  console.log(selectedSettings);

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 3000);
    } catch (error) {
      console.error("Failed to copy:", error);
    }
  };

  return (
    <div className="pb-26">
      <div className="transition-all duration-500 w-full mx-auto relative border border-[#fcb02d] rounded-4xl max-[500px]:mt-3">
        <ImageSlider selectedTab={selectedTab}>
          <div
            className="w-fit p-1 pb-5 flex flex-col h-fit gap-2
                            max-2xl:w-fit"
          >
            <img
              src="https://ik.imagekit.io/chizwebappv3/Call-of-Duty-Mobile-Logo-PNG-Image.png?updatedAt=1794075853073"
              alt=""
              className="w-50"
            />

            <div className="flex flex-col max-2xl:max-w-100 max-xl:max-w-75">
              <h1
                className="text-8xl font-bold italic leading-15 text-shadow-[2px_2px_5px_rgba(0,0,0,1),2px_2px_5px_rgba(0,0,0,1)]
                max-2xl:text-6xl max-xl:text-5xl max-sm:text-4xl max-sm:leading-10"
              >
                Chiz's <span className="text-[#fab02d]">Settings</span>
              </h1>
              <h2
                className="font-semibold text-2xl text-shadow-[2px_2px_5px_rgba(0,0,0,1),2px_2px_5px_rgba(0,0,0,1)]
                               max-2xl:text-xl max-sm:text-lg"
              >
                This is my basic settings and sensitivity
              </h2>
            </div>

            <div className="flex gap-4 max-[375px]:text-sm max-[375px]:gap-2">
              <div
                className="flex p-2 px-4 rounded-4xl bg-[#fab02d] w-fit items-center gap-2 max-[375px]:px-2 cursor-pointer"
                onClick={() => navigate("/Metas")}
              >
                <HugeiconsIcon icon={AtomicPowerIcon} className="text-black" />
                <p className="text-black font-semibold">Meta Builds</p>
              </div>
              <div
                className="flex p-2 px-4 rounded-4xl border border-white w-fit items-center gap-2 bg-[#00000071] max-[375px]:px-2 cursor-pointer"
                onClick={() => navigate("/chiz")}
              >
                <HugeiconsIcon icon={CheeseIcon} className="text-[#dad9d9]" />
                <p className="text-white font-semibold text-shadow-[2px_2px_5px_rgba(0,0,0,1),2px_2px_5px_rgba(0,0,0,1)] cursor-pointer">
                  Chiz's Fave Guns
                </p>
              </div>
            </div>
          </div>
        </ImageSlider>
      </div>
      <div className="">
        <div className="settings-button-container">
          <input
            type="radio"
            name="settings-radio"
            id="radio-basic"
            checked={selectedSettings === "basic"}
            onChange={() => setSelectedSettings("basic")}
          />
          <label htmlFor="radio-basic">Basic Settings</label>
          <input
            type="radio"
            name="settings-radio"
            id="radio-hud"
            checked={selectedSettings === "hud"}
            onChange={() => setSelectedSettings("hud")}
          />
          <label htmlFor="radio-hud">Hud</label>
          <input
            type="radio"
            name="settings-radio"
            id="radio-sensi"
            checked={selectedSettings === "sensi"}
            onChange={() => setSelectedSettings("sensi")}
          />
          <label htmlFor="radio-sensi">Sensitivity</label>

          <div className="settings-glider-container">
            <div className="settings-glider"></div>
          </div>
        </div>

        {/* basic settings */}
        <div className={`${selectedSettings === "basic" ? "" : "hidden"} px-2`}>
          <LazyImage
            src={basicSettingsImage}
            className="w-full rounded-xl border border-[#fab02d]"
          />
        </div>

        {/* hud */}
        <div className={`${selectedSettings === "hud" ? "" : "hidden"} px-2`}>
          <LazyImage
            src={hudImage}
            className=" rounded-xl border border-[#fab02d] w-full"
          />
          <div
            className={`flex mx-auto cursor-pointer bg-[#fab02d] w-fit p-2 px-4 rounded-2xl mt-5 gap-1 text-center ${
              copied ? "border-2 border-[#27c200]" : ""
            }`}
            onClick={() =>
              handleCopy("7282426619722298476-7283485376405406011")
            }
          >
            <p className="text-black max-[447px]:text-sm">
              Hud Code:{" "}
              <span className="font-semibold">
                7282426619722298476-7283485376405406011
              </span>
            </p>
            {copied ? (
              <HugeiconsIcon icon={CheckCheckIcon} className="text-black" />
            ) : (
              <HugeiconsIcon icon={CopyIcon} className="text-black" />
            )}
          </div>
        </div>

        {/* sensitivity */}
        <div className={`${selectedSettings === "sensi" ? "" : "hidden"} px-2`}>
          <div className="h-12 flex items-center">
            <div className="h-8 aspect-square relative overflow-hidden">
              <div className="w-2 h-20 rotate-20 bg-[#fcb02d] absolute top-1/2 left-1/2 -translate-1/2"></div>
            </div>
            <h2 className="text-2xl font-semibold">Rotation Mode</h2>
          </div>
          <LazyImage
            src={rotationModeImage}
            className=" rounded-xl border border-[#fab02d] w-full"
          />
          <div className="h-12 flex items-center">
            <div className="h-8 aspect-square relative overflow-hidden">
              <div className="w-2 h-20 rotate-20 bg-[#fcb02d] absolute top-1/2 left-1/2 -translate-1/2"></div>
            </div>
            <h2 className="text-2xl font-semibold">
              Camera/Firing Sensitivity
            </h2>
          </div>
          <LazyImage
            src={cameraFiringImage}
            className=" rounded-xl border border-[#fab02d] w-full"
          />
          <div className="h-12 flex items-center">
            <div className="h-8 aspect-square relative overflow-hidden">
              <div className="w-2 h-20 rotate-20 bg-[#fcb02d] absolute top-1/2 left-1/2 -translate-1/2"></div>
            </div>
            <h2 className="text-2xl font-semibold">
              Gyro Camera/Firing Sensitivity
            </h2>
          </div>
          <LazyImage
            src={gyroCameraFiringImage}
            className=" rounded-xl border border-[#fab02d] w-full"
          />
          <button
            className={`flex mx-auto cursor-pointer bg-[#fab02d] w-fit p-2 px-4 rounded-2xl mt-5 gap-1 ${
              copied ? "border-2 border-[#27c200]" : ""
            }`}
            onClick={() => handleCopy(someData.sensitivityCode)}
          >
            <p className="text-black">
              Sensi Code:{" "}
              <span className="font-semibold">{someData.sensitivityCode}</span>
            </p>
            {copied ? (
              <HugeiconsIcon icon={CheckCheckIcon} className="text-black" />
            ) : (
              <HugeiconsIcon icon={CopyIcon} className="text-black" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Extras;
