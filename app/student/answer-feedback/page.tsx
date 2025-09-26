"use client";

import { Button } from "@/components/ui/button";
import { 
  ArrowLeft,
  Check,
  X,
  Clock,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Image assets from Figma
const imgAppLogoSimplest = "/logo.png";
const imgAvatar = "/avatar.png";

export default function StudentAnswerFeedbackPage() {
  const [timeRemaining, setTimeRemaining] = useState(10); // seconds until next question

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Auto-advance to quiz complete page
          window.location.href = "/student/quiz-complete";
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeRemaining]);

  const handleLeaveQuiz = () => {
    // Redirect back to student waiting page
    window.location.href = "/student/waiting";
  };

  const question = {
    id: 13,
    text: "What is the chief end of man?",
    options: [
      "To glorify God and enjoy him forever.",
      "To live for worldly ambition and selfish gain.",
      "To live hard and die well.",
      "To eat, drink, and be merry."
    ],
    correctAnswer: 0, // First option is correct
    studentAnswer: 2, // Student selected third option (incorrect)
  };

  const getOptionStyle = (index: number) => {
    if (index === question.correctAnswer) {
      return "bg-green-100 border-green-500"; // Correct answer - green
    } else if (index === question.studentAnswer && index !== question.correctAnswer) {
      return "bg-red-100 border-red-500"; // Student's wrong answer - red
    } else {
      return "bg-white border-neutral-200"; // Other options - neutral
    }
  };

  const getRadioButtonStyle = (index: number) => {
    if (index === question.correctAnswer) {
      return "border-green-500 bg-green-100"; // Correct answer
    } else if (index === question.studentAnswer && index !== question.correctAnswer) {
      return "border-red-500 bg-red-100"; // Student's wrong answer
    } else {
      return "border-neutral-200 bg-white"; // Other options
    }
  };

  const getRadioButtonContent = (index: number) => {
    if (index === question.correctAnswer) {
      return (
        <div className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] size-[11.675px] bg-green-500 rounded-full"></div>
      );
    } else if (index === question.studentAnswer && index !== question.correctAnswer) {
      return (
        <div className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] size-[11.675px] bg-red-500 rounded-full"></div>
      );
    } else {
      return null;
    }
  };

  const getIcon = (index: number) => {
    if (index === question.correctAnswer) {
      return <Check className="w-[26px] h-[26px] text-green-500" />;
    } else if (index === question.studentAnswer && index !== question.correctAnswer) {
      return <X className="w-[26px] h-[26px] text-red-500" />;
    } else {
      return null;
    }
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

      {/* Quiz Info */}
      <div className="absolute left-[33px] top-[113px]">
        <p className="font-['Geist:Medium',_sans-serif] font-medium text-[12px] text-neutral-500 tracking-[0.18px] leading-[1.5] w-[229px]">
          Ch. 1-2 Design Book Reading
        </p>
      </div>

      {/* Question Progress */}
      <div className="absolute left-[220px] top-[110px]">
        <div className="bg-transparent box-border content-stretch flex gap-[6px] items-center justify-center min-h-[24px] px-[8px] py-[3px] rounded-[4px] w-[32px]">
          <p className="font-['Geist:Medium',_sans-serif] font-medium text-[12px] text-center text-neutral-500 tracking-[0.18px] leading-[1.5] whitespace-pre">
            13/16
          </p>
        </div>
      </div>

      {/* Separator */}
      <div className="absolute left-[210px] top-[110px] w-px h-[24px]">
        <div className="bg-neutral-200 h-full w-px"></div>
      </div>

      {/* Question */}
      <div className="absolute left-[33px] top-[134px]">
        <p className="font-['Geist:SemiBold',_sans-serif] font-semibold text-[20px] text-neutral-900 tracking-[-0.4px] leading-[1.2] w-[331px]">
          Q: {question.text}
        </p>
      </div>

      {/* Answer Options with Feedback */}
      <div className="absolute left-[20px] top-[196px] space-y-[25px]">
        {question.options.map((option, index) => (
          <div
            key={index}
            className={`box-border content-stretch flex gap-[11.675px] h-[70px] items-start px-[17.513px] py-[11.675px] rounded-[14.152px] w-[349px] border-[1.459px] ${getOptionStyle(index)}`}
          >
            <div className="box-border content-stretch flex gap-[11.675px] items-center pb-0 pt-[3.649px] px-0 relative shrink-0">
              <div className="relative shrink-0 size-[23.351px]">
                <div className="absolute left-1/2 size-[21.891px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
                  <div className={`absolute inset-[-6.67%] rounded-full border-2 ${getRadioButtonStyle(index)}`}>
                    {getRadioButtonContent(index)}
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col items-start relative shrink-0 w-[240px]">
              <div className="font-['Geist:SemiBold',_sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[20px] text-neutral-900 tracking-[-0.4px] w-full">
                <p>{option}</p>
              </div>
            </div>
            {/* Icon for correct/incorrect */}
            <div className="absolute right-[17.513px] top-[11.68px]">
              {getIcon(index)}
            </div>
          </div>
        ))}
      </div>

      {/* Waiting Button */}
      <div className="absolute left-[23px] top-[701px]">
        <div className="bg-white flex items-center justify-center gap-3 h-14 px-8 rounded-lg w-[349px] opacity-50 border border-neutral-200 shadow-sm">
          <Clock className="w-5 h-5 text-neutral-900" />
          <p className="font-medium text-lg text-neutral-900">
            Waiting on Professor ({timeRemaining}s)
          </p>
        </div>
      </div>

      {/* Leave Quiz Button */}
      <div className="absolute left-[134px] top-[792px]">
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
