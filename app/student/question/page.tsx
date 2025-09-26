"use client";

import { Button } from "@/components/ui/button";
import { 
  ArrowLeft,
  Pause,
  Circle,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Image assets from Figma
const imgAppLogoSimplest = "/logo.png";
const imgAvatar = "/avatar.png";

export default function StudentQuestionPage() {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [timeRemaining, setTimeRemaining] = useState(17); // seconds
  const [isPaused, setIsPaused] = useState(false);

  // Timer countdown
  useEffect(() => {
    if (isPaused || timeRemaining <= 0) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Auto-submit when time runs out
          handleSubmitAnswer();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, timeRemaining]);

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
  };

  const handleSubmitAnswer = () => {
    if (selectedAnswer !== null) {
      console.log("Submitting answer:", selectedAnswer);
      // Redirect to answer feedback page
      window.location.href = "/student/answer-feedback";
    }
  };

  const handleLeaveQuiz = () => {
    // Redirect back to student waiting page
    window.location.href = "/student/waiting";
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const question = {
    id: 13,
    text: "What is the chief end of man?",
    options: [
      "To glorify God and enjoy him forever.",
      "To live for worldly ambition and selfish gain.",
      "To live hard and die well.",
      "To eat, drink, and be merry."
    ]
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

      {/* Timer Circle */}
      <div className="absolute left-[149.41px] top-[186.41px] size-[95.174px]">
        <div className="relative size-full">
          {/* Timer Circle Background */}
          <div className="absolute inset-0 rounded-full border-4 border-sky-500 border-dashed"></div>
          
          {/* Timer Text */}
          <div className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]">
            <p className="font-['Geist:SemiBold',_sans-serif] font-semibold text-[35.112px] text-sky-500 tracking-[-0.3511px] leading-none">
              {formatTime(timeRemaining)}
            </p>
          </div>
          
          {/* Pause Icon */}
          <div className="absolute left-1/2 top-[70%] translate-x-[-50%] translate-y-[-50%]">
            <button
              onClick={() => setIsPaused(!isPaused)}
              className="w-[20.52px] h-[20.52px] text-sky-500 hover:text-sky-600 transition-colors"
            >
              <Pause className="w-full h-full" />
            </button>
          </div>
        </div>
      </div>

      {/* Answer Options */}
      <div className="absolute left-[21px] top-[321px] space-y-[25px]">
        {question.options.map((option, index) => (
          <div
            key={index}
            onClick={() => handleAnswerSelect(index)}
            className={`bg-white box-border content-stretch flex gap-[11.675px] h-[70px] items-start px-[17.513px] py-[11.675px] rounded-[14.152px] w-[349px] cursor-pointer transition-all duration-200 ${
              selectedAnswer === index 
                ? "bg-orange-100 border-[1.459px] border-orange-500" 
                : "border-[1.459px] border-neutral-200 hover:border-neutral-300"
            }`}
          >
            <div className="box-border content-stretch flex gap-[11.675px] items-center pb-0 pt-[3.649px] px-0 relative shrink-0">
              <div className="relative shrink-0 size-[23.351px]">
                <div className="absolute left-1/2 size-[21.891px] top-1/2 translate-x-[-50%] translate-y-[-50%]">
                  <div className={`absolute inset-[-6.67%] rounded-full border-2 ${
                    selectedAnswer === index 
                      ? "border-orange-500 bg-orange-100" 
                      : "border-neutral-200 bg-white"
                  }`}>
                    {selectedAnswer === index && (
                      <div className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] size-[11.675px] bg-orange-500 rounded-full"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px relative shrink-0">
              <div className="font-['Geist:SemiBold',_sans-serif] font-semibold leading-[1.2] relative shrink-0 text-[20px] text-neutral-900 tracking-[-0.4px] w-full">
                <p>{option}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Button */}
      <div className="absolute left-[23px] top-[701px]">
        <button
          onClick={handleSubmitAnswer}
          disabled={selectedAnswer === null}
          className="bg-orange-500 hover:bg-orange-600 disabled:bg-neutral-300 disabled:cursor-not-allowed flex items-center justify-center h-14 px-8 rounded-lg w-[349px] transition-colors font-medium text-white text-lg"
        >
          Submit Answer
        </button>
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
