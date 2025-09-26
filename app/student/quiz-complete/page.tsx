"use client";

import { Button } from "@/components/ui/button";
import { 
  ArrowRight,
  Check,
  X,
  BookOpen,
  TrendingUp,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Image assets from Figma
const imgAppLogoSimplest = "/logo.png";
const imgAvatar = "/avatar.png";

export default function StudentQuizCompletePage() {
  const handleExit = () => {
    // Redirect back to student page
    window.location.href = "/student";
  };

  // Mock quiz results data
  const quizResults = {
    courseName: "Ch. 1-2 Design Book Reading",
    totalQuestions: 16,
    correctAnswers: 13,
    percentage: 81,
    questions: [
      {
        id: 1,
        text: "What is the chief end of man?",
        type: "Multiple Choice",
        correctAnswer: 0,
        studentAnswer: 2, // Student got it wrong
        options: [
          "To glorify God and enjoy him forever.",
          "To live for worldly ambition and selfish gain.",
          "To live hard and die well.",
          "To eat, drink, and be merry."
        ],
        showCorrect: true,
        showStudent: true
      },
      {
        id: 2,
        text: "Which of the following are rights secured in the U.S. Constitution?",
        type: "Multiple Select",
        correctAnswers: [0, 1, 3], // Freedom of speech, assembly, bear arms
        studentAnswers: [0, 1, 2], // Student selected food/water/shelter instead of bear arms
        options: [
          "Freedom of speech",
          "Freedom of assembly", 
          "Food, water, and shelter",
          "Freedom to keep and bear arms."
        ],
        showCorrect: true,
        showStudent: true
      },
      {
        id: 3,
        text: "What is the square root of 289?",
        type: "Multiple Choice",
        correctAnswer: 0,
        studentAnswer: 0, // Student got it right
        options: [
          "17",
          "19",
          "21",
          "23"
        ],
        showCorrect: true,
        showStudent: false // Only show correct answer since they got it right
      }
    ]
  };

  const getOptionStyle = (question: any, optionIndex: number) => {
    const isCorrect = question.correctAnswers ? 
      question.correctAnswers.includes(optionIndex) : 
      question.correctAnswer === optionIndex;
    const isStudentAnswer = question.studentAnswers ? 
      question.studentAnswers.includes(optionIndex) : 
      question.studentAnswer === optionIndex;
    
    if (isCorrect) {
      return "bg-green-100 border-green-500"; // Correct answer - green
    } else if (isStudentAnswer && !isCorrect) {
      return "bg-red-100 border-red-500"; // Student's wrong answer - red
    } else {
      return "bg-white border-neutral-200"; // Other options - neutral
    }
  };

  const getRadioButtonStyle = (question: any, optionIndex: number) => {
    const isCorrect = question.correctAnswers ? 
      question.correctAnswers.includes(optionIndex) : 
      question.correctAnswer === optionIndex;
    const isStudentAnswer = question.studentAnswers ? 
      question.studentAnswers.includes(optionIndex) : 
      question.studentAnswer === optionIndex;
    
    if (isCorrect) {
      return "border-green-500 bg-green-100"; // Correct answer
    } else if (isStudentAnswer && !isCorrect) {
      return "border-red-500 bg-red-100"; // Student's wrong answer
    } else {
      return "border-neutral-200 bg-white"; // Other options
    }
  };

  const getRadioButtonContent = (question: any, optionIndex: number) => {
    const isCorrect = question.correctAnswers ? 
      question.correctAnswers.includes(optionIndex) : 
      question.correctAnswer === optionIndex;
    const isStudentAnswer = question.studentAnswers ? 
      question.studentAnswers.includes(optionIndex) : 
      question.studentAnswer === optionIndex;
    
    if (isCorrect) {
      return (
        <div className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] size-[8px] bg-green-500 rounded-full"></div>
      );
    } else if (isStudentAnswer && !isCorrect) {
      return (
        <div className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] size-[8px] bg-red-500 rounded-full"></div>
      );
    } else {
      return null;
    }
  };

  const getCheckboxContent = (question: any, optionIndex: number) => {
    const isCorrect = question.correctAnswers ? 
      question.correctAnswers.includes(optionIndex) : 
      question.correctAnswer === optionIndex;
    const isStudentAnswer = question.studentAnswers ? 
      question.studentAnswers.includes(optionIndex) : 
      question.studentAnswer === optionIndex;
    
    if (isCorrect) {
      return (
        <div className="absolute bg-green-500 left-0 rounded-[4px] size-[16px] top-0">
          <Check className="w-[8px] h-[8px] text-white absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]" />
        </div>
      );
    } else if (isStudentAnswer && !isCorrect) {
      return (
        <div className="absolute bg-red-500 left-0 rounded-[4px] size-[16px] top-0">
          <X className="w-[8px] h-[8px] text-white absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%]" />
        </div>
      );
    } else {
      return (
        <div className="absolute bg-white left-0 rounded-[4px] size-[16px] top-0 border border-neutral-200"></div>
      );
    }
  };

  const getIcon = (question: any, optionIndex: number) => {
    const isCorrect = question.correctAnswers ? 
      question.correctAnswers.includes(optionIndex) : 
      question.correctAnswer === optionIndex;
    const isStudentAnswer = question.studentAnswers ? 
      question.studentAnswers.includes(optionIndex) : 
      question.studentAnswer === optionIndex;
    
    if (isCorrect) {
      return <Check className="w-[14px] h-[14px] text-green-500" />;
    } else if (isStudentAnswer && !isCorrect) {
      return <X className="w-[14px] h-[14px] text-red-500" />;
    } else {
      return null;
    }
  };

  const shouldShowOption = (question: any, optionIndex: number) => {
    const isCorrect = question.correctAnswers ? 
      question.correctAnswers.includes(optionIndex) : 
      question.correctAnswer === optionIndex;
    const isStudentAnswer = question.studentAnswers ? 
      question.studentAnswers.includes(optionIndex) : 
      question.studentAnswer === optionIndex;
    
    // Show option if it's correct, or if it's the student's wrong answer
    return isCorrect || isStudentAnswer;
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
      <div className="absolute left-[20px] top-[135px]">
        <p className="font-['Geist:Medium',_sans-serif] font-medium text-[12px] text-neutral-500 tracking-[0.18px] leading-[1.5] w-[373px]">
          {quizResults.courseName}
        </p>
      </div>

      {/* End of Quiz Title */}
      <div className="absolute left-[20px] top-[108px]">
        <p className="font-['Geist:SemiBold',_sans-serif] font-semibold text-[20px] text-neutral-900 tracking-[-0.4px] leading-[1.2] w-[373px]">
          End of Quiz
        </p>
      </div>

      {/* Stats Badges */}
      <div className="absolute left-[18px] top-[162px] flex gap-2">
        <div className="bg-sky-200 flex items-center gap-2 h-6 px-2 rounded-lg">
          <BookOpen className="h-3 w-3 text-neutral-900" />
          <p className="font-medium text-xs text-neutral-900">
            {quizResults.correctAnswers}/{quizResults.totalQuestions}
          </p>
        </div>
        <div className="bg-sky-200 flex items-center gap-2 h-6 px-2 rounded-lg">
          <TrendingUp className="h-3 w-3 text-neutral-900" />
          <p className="font-medium text-xs text-neutral-900">
            {quizResults.percentage}%
          </p>
        </div>
      </div>

      {/* Exit Button */}
      <div className="absolute left-[305px] top-[108px]">
        <button
          onClick={handleExit}
          className="bg-orange-500 hover:bg-orange-600 flex items-center justify-center gap-2 h-8 px-3 rounded-lg transition-colors font-medium text-white text-sm"
        >
          Exit
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Question Results */}
      <div className="absolute left-[20px] top-[216px] space-y-[25px]">
        {quizResults.questions.map((question, questionIndex) => (
          <div key={question.id} className="bg-white rounded-lg w-[352px] border border-neutral-200 shadow-sm">
            {/* Question Header */}
            <div className="px-4 pt-5 pb-5">
              <p className="font-medium text-xs text-neutral-900">
                Q{question.id}: {question.text}
              </p>
            </div>

            {/* Answer Options */}
            <div className="px-4 pb-4 space-y-2">
              {question.options.map((option, optionIndex) => {
                if (!shouldShowOption(question, optionIndex)) return null;
                
                return (
                  <div
                    key={optionIndex}
                    className={`flex gap-2 items-start px-3 py-2 rounded-lg border ${getOptionStyle(question, optionIndex)}`}
                  >
                    <div className="flex items-center pt-0.5">
                      <div className="w-4 h-4">
                        {question.type === "Multiple Choice" ? (
                          <div className="w-4 h-4">
                            <div className={`w-4 h-4 rounded-full border-2 ${getRadioButtonStyle(question, optionIndex)}`}>
                              {getRadioButtonContent(question, optionIndex)}
                            </div>
                          </div>
                        ) : (
                          <div className="w-4 h-4">
                            {getCheckboxContent(question, optionIndex)}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex-1">
                      <p className="font-normal text-xs text-neutral-900">
                        {option}
                      </p>
                    </div>
                    {/* Icon for correct/incorrect */}
                    <div className="absolute right-3 top-2">
                      {getIcon(question, optionIndex)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Exit Button */}
      <div className="absolute left-[21px] top-[788px]">
        <button
          onClick={handleExit}
          className="bg-orange-500 hover:bg-orange-600 flex items-center justify-center gap-2 h-12 px-6 rounded-lg w-[352px] transition-colors font-medium text-white text-sm"
        >
          Exit
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
