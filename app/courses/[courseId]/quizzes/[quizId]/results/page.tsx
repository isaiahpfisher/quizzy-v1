"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  ChevronRight, 
  Download, 
  MoreHorizontal, 
  Play,
  Copy,
  Trash2,
  RotateCcw
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Mock data for quiz results
const quizResults = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  courseName: "Human-Computer Interaction",
  status: "Completed",
  totalStudents: 13,
  completedStudents: 12,
  averageScore: 78,
  questions: [
    {
      id: 1,
      text: "What is the chief end of man?",
      type: "Multiple Choice",
      correctAnswer: 0,
      options: [
        "To glorify God and enjoy him forever.",
        "To live hard and die well.",
        "To live for worldly ambition and selfish gain",
        "To eat, drink, and be merry."
      ],
      results: [
        { option: 0, percentage: 80, isCorrect: true },
        { option: 1, percentage: 6, isCorrect: false },
        { option: 2, percentage: 0, isCorrect: false },
        { option: 3, percentage: 14, isCorrect: false }
      ]
    },
    {
      id: 2,
      text: "Which of the following are rights secured in the U.S. Constitution?",
      type: "Multiple Select",
      correctAnswers: [0, 2, 3],
      options: [
        "Freedom of speech",
        "Food, water, and shelter",
        "Freedom of assembly",
        "The right to keep and bear arms"
      ],
      results: [
        { option: 0, percentage: 85, isCorrect: true },
        { option: 1, percentage: 5, isCorrect: false },
        { option: 2, percentage: 78, isCorrect: true },
        { option: 3, percentage: 92, isCorrect: true }
      ]
    },
    {
      id: 3,
      text: "Who is your favorite professor?",
      type: "Multiple Choice",
      correctAnswer: 0,
      options: [
        "Professor David North",
        "Professor Pat Smith",
        "Professor Daniel Griffin",
        "Professor Glen Davis"
      ],
      results: [
        { option: 0, percentage: 45, isCorrect: true },
        { option: 1, percentage: 25, isCorrect: false },
        { option: 2, percentage: 20, isCorrect: false },
        { option: 3, percentage: 10, isCorrect: false }
      ]
    }
  ]
};

export default function QuizResultsPage({ params }: { params: { courseId: string; quizId: string } }) {
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  const handleExportResults = () => {
    console.log("Exporting quiz results...");
  };

  const handleResumeQuiz = () => {
    console.log("Resuming quiz...");
  };

  const handleRestartQuiz = () => {
    console.log("Restarting quiz...");
  };

  const handleDuplicateQuiz = () => {
    console.log("Duplicating quiz...");
  };

  const handleDeleteQuiz = () => {
    console.log("Deleting quiz...");
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navbar */}
      <div className="bg-white border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/courses" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">Q</span>
                </div>
                <span className="text-2xl font-bold text-neutral-900">Quizzy</span>
              </Link>
            </div>
            <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
              <Image
                src="/avatar.png"
                alt="User Avatar"
                width={48}
                height={48}
                className="rounded-full"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-neutral-500 mb-6">
          <Link href="/courses" className="hover:text-neutral-700">Courses</Link>
          <ChevronRight className="w-4 h-4" />
          <span>{quizResults.courseName}</span>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/courses/${params.courseId}`} className="hover:text-neutral-700">Quizzes</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">{quizResults.title}</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-semibold text-neutral-900 mb-4">
                {quizResults.title} - Results
              </h1>
            </div>
            
            {/* Action Buttons */}
            <div className="flex items-center gap-3 ml-8">
              <Button
                onClick={handleExportResults}
                className="bg-orange-500 hover:bg-orange-600 text-white h-9 px-4 rounded-lg"
              >
                <Download className="w-4 h-4 mr-2" />
                Export Results
              </Button>
              
              <DropdownMenu open={isMoreMenuOpen} onOpenChange={setIsMoreMenuOpen}>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="outline"
                    className="h-9 px-4 rounded-lg border-neutral-200 hover:bg-neutral-50"
                  >
                    <MoreHorizontal className="w-4 h-4 mr-2" />
                    More
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuItem onClick={handleResumeQuiz}>
                    <Play className="w-4 h-4 mr-2" />
                    Resume Quiz
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleRestartQuiz}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Restart Quiz
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handleDuplicateQuiz} className="bg-neutral-100">
                    <Copy className="w-4 h-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleDeleteQuiz} className="text-red-600 focus:text-red-600">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete Quiz
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>

        {/* Quiz Results Summary */}
        <div className="mb-8">
          <div className="bg-white border border-neutral-200 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-neutral-900 mb-1">
                  {quizResults.completedStudents}
                </div>
                <div className="text-sm text-neutral-500">Students Completed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neutral-900 mb-1">
                  {quizResults.averageScore}%
                </div>
                <div className="text-sm text-neutral-500">Average Score</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-neutral-900 mb-1">
                  {quizResults.questions.length}
                </div>
                <div className="text-sm text-neutral-500">Questions</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {Math.round((quizResults.completedStudents / quizResults.totalStudents) * 100)}%
                </div>
                <div className="text-sm text-neutral-500">Completion Rate</div>
              </div>
            </div>
          </div>
        </div>

        {/* Question Results */}
        <div className="space-y-6">
          {quizResults.questions.map((question, index) => (
            <Card key={question.id} className="bg-white border-neutral-200 shadow-sm">
              <CardContent className="p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    {question.text}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="bg-sky-200 text-neutral-900 text-xs">
                      {question.type}
                    </Badge>
                  </div>
                </div>

                {/* Answer Options with Results */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {question.options.map((option, optionIndex) => {
                    const result = question.results.find(r => r.option === optionIndex);
                    const percentage = result?.percentage || 0;
                    const isCorrect = result?.isCorrect || false;
                    
                    return (
                      <div
                        key={optionIndex}
                        className={`p-4 rounded-lg border transition-colors ${
                          isCorrect 
                            ? "bg-green-100 border-green-200" 
                            : "bg-white border-neutral-200"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex-1">
                            <div className="text-base text-neutral-900 mb-2">
                              {option}
                            </div>
                            {/* Visual bar showing percentage */}
                            <div className="w-full bg-neutral-200 rounded-full h-2 mb-2">
                              <div
                                className={`h-2 rounded-full transition-all duration-300 ${
                                  isCorrect ? "bg-green-500" : "bg-neutral-400"
                                }`}
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                          <div className="ml-4">
                            <Badge
                              variant="secondary"
                              className={`${
                                isCorrect 
                                  ? "bg-green-500 text-white" 
                                  : "bg-neutral-200 text-neutral-900"
                              } text-xs`}
                            >
                              {percentage}%
                            </Badge>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Actions */}
        <div className="mt-12 flex justify-center gap-4">
          <Button
            onClick={handleResumeQuiz}
            variant="outline"
            className="h-12 px-8 rounded-lg"
          >
            <Play className="w-5 h-5 mr-2" />
            Resume Quiz
          </Button>
          <Button
            onClick={handleRestartQuiz}
            variant="outline"
            className="h-12 px-8 rounded-lg"
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Restart Quiz
          </Button>
          <Button
            onClick={handleExportResults}
            className="bg-orange-500 hover:bg-orange-600 text-white h-12 px-8 rounded-lg"
          >
            <Download className="w-5 h-5 mr-2" />
            Export Results
          </Button>
        </div>
      </div>
    </div>
  );
}
