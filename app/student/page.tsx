"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  ArrowRight,
  QrCode,
  User,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Image assets from Figma
const imgAppLogoSimplest = "/logo.png";
const imgAvatar = "/avatar.png";

export default function StudentPage() {
  const [otpValues, setOtpValues] = useState(["", "", "", "", "", ""]);
  const [currentFocus, setCurrentFocus] = useState(0); // First input is focused

  const handleOtpChange = (index: number, value: string) => {
    if (value.length > 1) return; // Only allow single character
    
    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);
    
    // Auto-focus next input
    if (value && index < 5) {
      setCurrentFocus(index + 1);
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      setCurrentFocus(index - 1);
    }
  };

  const handleJoin = () => {
    const joinCode = otpValues.join("");
    if (joinCode.length === 6) {
      // Redirect to student waiting page
      window.location.href = `/student/waiting`;
    }
  };

  const handleScanQR = () => {
    // Redirect to student waiting page (simulating QR code scan)
    window.location.href = `/student/waiting`;
  };

  return (
    <div className="bg-neutral-50 min-h-screen relative">
      {/* Navbar */}
      <div className="absolute bg-white h-[85px] left-0 top-0 w-full border border-black">
        <div className="absolute left-[20px] size-[48px] top-[24px]">
          <img 
            alt="App Logo" 
            className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" 
            src={imgAppLogoSimplest} 
          />
        </div>
        <div className="absolute left-[322px] overflow-clip size-[48px] top-[24px]">
          <img 
            alt="Avatar" 
            className="block max-w-none size-full" 
            height="48" 
            src={imgAvatar} 
            width="48" 
          />
        </div>
        <div className="absolute right-[20px] top-[24px]">
          <Link href="/demo">
            <Button variant="outline" className="h-9 px-4 rounded-lg">
              <Play className="w-4 h-4 mr-2" />
              Demo Nav
            </Button>
          </Link>
        </div>
      </div>

      {/* Quiz Title */}
      <div className="absolute font-['Geist:SemiBold',_sans-serif] font-semibold leading-[1.2] left-[196.5px] text-[24px] text-center text-neutral-900 top-[192px] tracking-[-0.48px] translate-x-[-50%] w-[393px]">
        <p>Ch. 1-2 Design Book Reading</p>
      </div>

      {/* OTP Input Fields */}
      <div className="absolute content-stretch flex gap-[11.333px] items-center left-[24px] top-[278px]">
        {/* First group of 3 digits */}
        <div className="box-border content-stretch flex items-center pl-0 pr-[1.417px] py-0 relative shrink-0">
          <div className="mr-[-1.417px] relative shrink-0 size-[51px]">
            <div className="absolute left-1/2 size-[48.167px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
              <div className="absolute inset-[-2.941%] bg-white border border-neutral-300 rounded-[5.667px]"></div>
            </div>
            <input
              type="text"
              maxLength={1}
              value={otpValues[0]}
              onChange={(e) => handleOtpChange(0, e.target.value)}
              onKeyDown={(e) => handleKeyDown(0, e)}
              className="absolute flex flex-col font-['Geist:Regular',_sans-serif] font-normal justify-center leading-[1.5] left-1/2 size-[48.167px] text-[19.83px] text-center text-neutral-900 top-1/2 tracking-[0.0991px] translate-x-[-50%] translate-y-[-50%] bg-transparent border-none outline-none"
              autoFocus={currentFocus === 0}
            />
          </div>
          <div className="mr-[-1.417px] relative shrink-0 size-[51px]">
            <div className="absolute bg-white left-1/2 size-[48.167px] top-1/2 translate-x-[-50%] translate-y-[-50%] border border-neutral-300 rounded-[5.667px]"></div>
            <input
              type="text"
              maxLength={1}
              value={otpValues[1]}
              onChange={(e) => handleOtpChange(1, e.target.value)}
              onKeyDown={(e) => handleKeyDown(1, e)}
              className="absolute flex flex-col font-['Geist:Regular',_sans-serif] font-normal justify-center leading-[1.5] left-1/2 size-[48.167px] text-[19.83px] text-center text-neutral-900 top-1/2 tracking-[0.0991px] translate-x-[-50%] translate-y-[-50%] bg-transparent border-none outline-none"
              autoFocus={currentFocus === 1}
            />
          </div>
          <div className="mr-[-1.417px] relative shrink-0 size-[51px]">
            <div className="absolute size-[48.167px] translate-x-[-50%] translate-y-[-50%] bg-white border border-neutral-300 rounded-[5.667px]" style={{ top: "calc(50% - 0.21px)", left: "calc(50% - 0.08px)" }}></div>
            <input
              type="text"
              maxLength={1}
              value={otpValues[2]}
              onChange={(e) => handleOtpChange(2, e.target.value)}
              onKeyDown={(e) => handleKeyDown(2, e)}
              className="absolute flex flex-col font-['Geist:Regular',_sans-serif] font-normal justify-center leading-[1.5] left-1/2 size-[48.167px] text-[19.83px] text-center text-neutral-900 top-1/2 tracking-[0.0991px] translate-x-[-50%] translate-y-[-50%] bg-transparent border-none outline-none"
              autoFocus={currentFocus === 2}
            />
          </div>
        </div>

        {/* Separator */}
        <div className="bg-neutral-900 h-[2.833px] rounded-[1.417px] shrink-0 w-[22.667px]"></div>

        {/* Second group of 3 digits */}
        <div className="box-border content-stretch flex items-center pl-0 pr-[1.417px] py-0 relative shrink-0">
          <div className="mr-[-1.417px] relative shrink-0 size-[51px]">
            <div className="absolute left-1/2 size-[48.167px] top-1/2 translate-x-[-50%] translate-y-[-50%] bg-white border border-neutral-300 rounded-[5.667px]"></div>
            <input
              type="text"
              maxLength={1}
              value={otpValues[3]}
              onChange={(e) => handleOtpChange(3, e.target.value)}
              onKeyDown={(e) => handleKeyDown(3, e)}
              className="absolute flex flex-col font-['Geist:Regular',_sans-serif] font-normal justify-center leading-[1.5] left-1/2 size-[48.167px] text-[19.83px] text-center text-neutral-900 top-1/2 tracking-[0.0991px] translate-x-[-50%] translate-y-[-50%] bg-transparent border-none outline-none"
              autoFocus={currentFocus === 3}
            />
          </div>
          <div className="mr-[-1.417px] relative shrink-0 size-[51px]">
            <div className="absolute bg-white left-1/2 size-[48.167px] top-1/2 translate-x-[-50%] translate-y-[-50%] border border-neutral-300 rounded-[5.667px]"></div>
            <input
              type="text"
              maxLength={1}
              value={otpValues[4]}
              onChange={(e) => handleOtpChange(4, e.target.value)}
              onKeyDown={(e) => handleKeyDown(4, e)}
              className="absolute flex flex-col font-['Geist:Regular',_sans-serif] font-normal justify-center leading-[1.5] left-1/2 size-[48.167px] text-[19.83px] text-center text-neutral-900 top-1/2 tracking-[0.0991px] translate-x-[-50%] translate-y-[-50%] bg-transparent border-none outline-none"
              autoFocus={currentFocus === 4}
            />
          </div>
          <div className="mr-[-1.417px] relative shrink-0 size-[51px]">
            <div className="absolute bg-white left-1/2 size-[48.167px] top-1/2 translate-x-[-50%] translate-y-[-50%] border border-neutral-300 rounded-[5.667px]"></div>
            <input
              type="text"
              maxLength={1}
              value={otpValues[5]}
              onChange={(e) => handleOtpChange(5, e.target.value)}
              onKeyDown={(e) => handleKeyDown(5, e)}
              className="absolute flex flex-col font-['Geist:Regular',_sans-serif] font-normal justify-center leading-[1.5] left-1/2 size-[48.167px] text-[19.83px] text-center text-neutral-900 top-1/2 tracking-[0.0991px] translate-x-[-50%] translate-y-[-50%] bg-transparent border-none outline-none"
              autoFocus={currentFocus === 5}
            />
          </div>
        </div>
      </div>

      {/* Join Button */}
      <button
        onClick={handleJoin}
        className="absolute bg-orange-500 hover:bg-orange-600 disabled:bg-neutral-300 disabled:cursor-not-allowed flex items-center justify-center gap-2 left-[25px] h-12 px-6 rounded-lg top-[412px] w-[343px] transition-colors font-medium text-white text-sm"
        disabled={otpValues.join("").length !== 6}
      >
        Join
        <ArrowRight className="w-4 h-4" />
      </button>

      {/* "or" text */}
      <div className="absolute font-['Geist:Medium',_sans-serif] font-medium leading-[1.5] left-[197.5px] text-[12px] text-center text-neutral-400 top-[479px] tracking-[0.18px] translate-x-[-50%] w-[37px]">
        <p>or</p>
      </div>

      {/* Separator lines */}
      <div className="absolute content-stretch flex h-px items-center left-[26px] top-[488px] w-[148px]">
        <div className="basis-0 bg-neutral-200 grow h-px min-h-px min-w-px shrink-0"></div>
      </div>
      <div className="absolute content-stretch flex h-px items-center left-[219px] top-[489px] w-[148px]">
        <div className="basis-0 bg-neutral-200 grow h-px min-h-px min-w-px shrink-0"></div>
      </div>

      {/* Scan QR Code Button */}
      <button
        onClick={handleScanQR}
        className="absolute flex items-center justify-center gap-2 left-[25px] h-12 px-6 rounded-lg top-[525px] w-[343px] border border-neutral-200 bg-white hover:bg-neutral-50 transition-colors font-medium text-neutral-900 text-sm shadow-sm"
      >
        Scan QR Code
        <QrCode className="w-4 h-4" />
      </button>
    </div>
  );
}