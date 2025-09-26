"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronRight, 
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  CheckCircle
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

// Mock data for question results
const questionResults = {
  id: 13,
  text: "What is the chief end of man?",
  type: "Multiple Choice",
  totalResponses: 15,
  options: [
    {
      id: 1,
      text: "To glorify God and enjoy him forever.",
      isCorrect: true,
      responses: 12,
      percentage: 80
    },
    {
      id: 2,
      text: "To live for worldly ambition and selfish gain.",
      isCorrect: false,
      responses: 0,
      percentage: 0
    },
    {
      id: 3,
      text: "To live hard and die well.",
      isCorrect: false,
      responses: 3,
      percentage: 6
    },
    {
      id: 4,
      text: "To eat, drink, and be merry.",
      isCorrect: false,
      responses: 7,
      percentage: 14
    }
  ]
};

const quizSession = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  courseName: "Human-Computer Interaction",
  currentQuestion: 13,
  nextQuestion: 14,
  totalQuestions: 16
};

export default function QuestionResultsPage({ params }: { params: { courseId: string; quizId: string } }) {
  const router = useRouter();

  const handleNextQuestion = () => {
    console.log("Going to next question");
    router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/live`);
  };

  const handleGoBack = () => {
    console.log("Going back to between questions screen");
    router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/between`);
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
          <span>{quizSession.courseName}</span>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/courses/${params.courseId}`} className="hover:text-neutral-700">Quizzes</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-500">{quizSession.title}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">Live</span>
        </div>

        {/* Quiz Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-semibold text-neutral-900 mb-2">
            {quizSession.title}
          </h1>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-5xl font-semibold text-neutral-900 mb-8">
            Q{questionResults.id}: {questionResults.text}
          </h2>

          {/* Answer Options with Results */}
          <div className="space-y-4">
            {questionResults.options.map((option, index) => (
              <Card
                key={option.id}
                className={`bg-white border-2 rounded-3xl transition-all duration-200 ${
                  option.isCorrect 
                    ? "border-green-500 bg-green-50" 
                    : "border-neutral-200"
                }`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    {/* Option Text */}
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-2">
                        <p className="text-2xl font-semibold text-neutral-900 leading-tight">
                          {option.text}
                        </p>
                        {option.isCorrect && (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-6 h-6 text-green-500" />
                            <span className="text-sm font-medium text-green-600">Correct Answer</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Progress Bar */}
                      <div className="w-full bg-neutral-200 rounded-full h-2 mb-4">
                        <div
                          className={`h-2 rounded-full transition-all duration-500 ${
                            option.isCorrect ? "bg-green-500" : "bg-neutral-400"
                          }`}
                          style={{ width: `${option.percentage}%` }}
                        />
                      </div>
                    </div>
                    
                    {/* Results */}
                    <div className="flex items-center gap-3 flex-shrink-0">
                      <Badge 
                        className={`text-base px-4 py-2 ${
                          option.isCorrect 
                            ? "bg-green-500 text-white" 
                            : "bg-neutral-200 text-neutral-900"
                        }`}
                      >
                        {option.responses}
                      </Badge>
                      <Badge 
                        className={`text-base px-4 py-2 flex items-center gap-2 ${
                          option.isCorrect 
                            ? "bg-green-500 text-white" 
                            : "bg-neutral-200 text-neutral-900"
                        }`}
                      >
                        {option.percentage}%
                        <ChevronRight className="w-4 h-4" />
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Summary Stats */}
        <div className="mb-8">
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-neutral-900 mb-1">
                    {questionResults.totalResponses}
                  </div>
                  <div className="text-sm text-neutral-500">Total Responses</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-600 mb-1">
                    {Math.round((questionResults.options.find(opt => opt.isCorrect)?.percentage || 0))}%
                  </div>
                  <div className="text-sm text-neutral-500">Correct Answer Rate</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-neutral-900 mb-1">
                    {questionResults.options.length}
                  </div>
                  <div className="text-sm text-neutral-500">Answer Options</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={handleGoBack}
            variant="outline"
            className="h-10 px-6"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
          
          <Button
            onClick={handleNextQuestion}
            className="bg-orange-500 hover:bg-orange-600 text-white h-10 px-6"
          >
            Next Question (Q{quizSession.nextQuestion})
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
