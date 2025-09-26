"use client";

import { Button } from "@/components/ui/button";
import { 
  Users,
  List,
  CheckCircle,
  Clock,
  ArrowLeft,
  User,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Image assets from Figma
const imgAppLogoSimplest = "/logo.png";
const imgAvatar = "/avatar.png";

export default function StudentWaitingPage() {
  const [studentsJoined, setStudentsJoined] = useState(11);
  const [isWaiting, setIsWaiting] = useState(true);

  // Simulate real-time updates and quiz start
  useEffect(() => {
    const interval = setInterval(() => {
      setStudentsJoined(prev => prev + Math.floor(Math.random() * 3) - 1);
    }, 5000);

    // Simulate quiz start after 10 seconds
    const quizStartTimer = setTimeout(() => {
      window.location.href = "/student/question";
    }, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(quizStartTimer);
    };
  }, []);

  const handleLeaveQuiz = () => {
    // Redirect back to student page
    window.location.href = "/student";
  };

  return (
    <div className="bg-neutral-50 relative min-h-screen">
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
      <div className="absolute font-['Geist:SemiBold',_sans-serif] font-semibold leading-[1.2] left-[196.5px] text-[24px] text-center text-neutral-900 top-[133px] tracking-[-0.48px] translate-x-[-50%] w-[393px]">
        <p>Ch. 1-2 Design Book Reading</p>
      </div>

      {/* Students Joined Alert */}
      <div className="absolute bg-sky-100 flex items-center gap-4 h-[73px] left-[33px] p-4 rounded-lg top-[207px] w-[328px] border border-sky-500">
        <div className="flex gap-3 items-center flex-1">
          <Users className="w-4 h-4 text-neutral-900" />
          <div className="flex flex-col">
            <p className="font-medium text-sm text-neutral-900">
              {studentsJoined} Students Joined
            </p>
          </div>
        </div>
        <div className="bg-sky-500 flex items-center justify-center h-6 px-4 rounded">
          <p className="font-medium text-xs text-white">
            Waiting
          </p>
        </div>
      </div>

      {/* Separator */}
      <div className="absolute content-stretch flex h-px items-center left-[30px] top-[325px] w-[333px]">
        <div className="basis-0 bg-neutral-200 grow h-px min-h-px min-w-px shrink-0"></div>
      </div>

      {/* Quiz Details Alert */}
      <div className="absolute bg-white flex gap-4 h-[73px] items-center left-[33px] p-4 rounded-lg top-[371px] w-[328px] border border-neutral-200">
        <div className="flex gap-3 items-start flex-1">
          <List className="w-4 h-4 text-neutral-900 mt-0.5" />
          <div className="flex flex-col">
            <p className="font-medium text-sm text-neutral-900">
              16 Questions
            </p>
            <p className="font-normal text-xs text-neutral-500">
              This quiz contains a mix of multiple-choice and multiple-selection questions.
            </p>
          </div>
        </div>
      </div>

      {/* Graded Alert */}
      <div className="absolute bg-white flex gap-4 h-[73px] items-center left-[33px] p-4 rounded-lg top-[456px] w-[328px] border border-neutral-200">
        <div className="flex gap-3 items-start flex-1">
          <CheckCircle className="w-4 h-4 text-neutral-900 mt-0.5" />
          <div className="flex flex-col">
            <p className="font-medium text-sm text-neutral-900">
              Graded
            </p>
            <p className="font-normal text-xs text-neutral-500">
              This quiz will be graded and recorded in Blackboard.
            </p>
          </div>
        </div>
      </div>

      {/* Timed Alert */}
      <div className="absolute bg-white flex gap-4 h-[73px] items-center left-[33px] p-4 rounded-lg top-[541px] w-[328px] border border-neutral-200">
        <div className="flex gap-3 items-start flex-1">
          <Clock className="w-4 h-4 text-neutral-900 mt-0.5" />
          <div className="flex flex-col">
            <p className="font-medium text-sm text-neutral-900">
              Timed
            </p>
            <p className="font-normal text-xs text-neutral-500">
              Be sure to submit your answers before time expires on each question!
            </p>
          </div>
        </div>
      </div>

      {/* Leave Quiz Button */}
      <div className="absolute left-[134px] top-[793px]">
        <button
          onClick={handleLeaveQuiz}
          className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-neutral-100 transition-colors font-medium text-neutral-900 text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Leave Quiz
        </button>
      </div>
    </div>
  );
}
