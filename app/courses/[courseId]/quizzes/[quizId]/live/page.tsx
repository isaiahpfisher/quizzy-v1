"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ChevronRight, 
  ChevronLeft, 
  ChevronRight as ChevronRightIcon,
  Eye,
  EyeOff,
  Pause,
  Play
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

// Mock data for quiz session with multiple questions
const quizSession = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  courseName: "Human-Computer Interaction",
  totalQuestions: 16,
  timeRemaining: 17, // seconds
  studentsJoined: 16,
  studentsAnswered: 9,
  liveResults: false,
  questions: [
    {
      id: 1,
      text: "What is the chief end of man?",
      type: "Multiple Choice",
      options: [
        { id: 1, text: "To glorify God and enjoy him forever.", isCorrect: true },
        { id: 2, text: "To live hard and die well.", isCorrect: false },
        { id: 3, text: "To live for worldly ambition and selfish gain.", isCorrect: false },
        { id: 4, text: "To eat, drink, and be merry.", isCorrect: false }
      ]
    },
    {
      id: 2,
      text: "Which of the following are rights secured in the U.S. Constitution?",
      type: "Multiple Select",
      options: [
        { id: 1, text: "Freedom of speech", isCorrect: true },
        { id: 2, text: "Food, water, and shelter", isCorrect: false },
        { id: 3, text: "Freedom of assembly", isCorrect: true },
        { id: 4, text: "The right to keep and bear arms", isCorrect: true }
      ]
    },
    {
      id: 3,
      text: "Who is your favorite professor?",
      type: "Multiple Choice",
      options: [
        { id: 1, text: "Professor David North", isCorrect: true },
        { id: 2, text: "Professor Pat Smith", isCorrect: false },
        { id: 3, text: "Professor Daniel Griffin", isCorrect: false },
        { id: 4, text: "Professor Glen Davis", isCorrect: false }
      ]
    }
  ]
};

export default function QuizLivePage({ params }: { params: { courseId: string; quizId: string } }) {
  const router = useRouter();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(quizSession.timeRemaining);
  const [isPaused, setIsPaused] = useState(false);
  const [showLiveResults, setShowLiveResults] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(`quiz-${params.quizId}-live-results`);
      return saved ? JSON.parse(saved) : quizSession.liveResults;
    }
    return quizSession.liveResults;
  });
  const [studentsAnswered, setStudentsAnswered] = useState(quizSession.studentsAnswered);
  const [isQuestionComplete, setIsQuestionComplete] = useState(false);

  const currentQuestion = quizSession.questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quizSession.questions.length - 1;

  // Timer countdown
  useEffect(() => {
    if (isPaused || timeRemaining <= 0 || isQuestionComplete) return;

    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        if (prev <= 1) {
          // Auto-advance when time runs out
          handleQuestionComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isPaused, timeRemaining, isQuestionComplete]);

  // Listen for localStorage changes to sync live results state
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `quiz-${params.quizId}-live-results` && e.newValue !== null) {
        setShowLiveResults(JSON.parse(e.newValue));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [params.quizId]);

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setTimeRemaining(17); // Reset timer
      setIsQuestionComplete(false);
    }
  };

  const handleNextQuestion = () => {
    if (isLastQuestion) {
      // Go to end of quiz
      router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/end`);
    } else {
      // Go to next question
      setCurrentQuestionIndex(prev => prev + 1);
      setTimeRemaining(17); // Reset timer
      setIsQuestionComplete(false);
    }
  };

  const handleSkipToNext = () => {
    handleQuestionComplete();
  };

  const handleQuestionComplete = () => {
    setIsQuestionComplete(true);
    // Auto-advance after 3 seconds
    setTimeout(() => {
      if (isLastQuestion) {
        router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/end`);
      } else {
        router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/between`);
      }
    }, 3000);
  };

  const handleTogglePause = () => {
    setIsPaused(!isPaused);
  };

  const handleToggleLiveResults = () => {
    const newValue = !showLiveResults;
    setShowLiveResults(newValue);
    if (typeof window !== 'undefined') {
      localStorage.setItem(`quiz-${params.quizId}-live-results`, JSON.stringify(newValue));
    }
    
    // Navigate to live-results page when revealing results
    if (newValue) {
      router.push(`/courses/${params.courseId}/quizzes/${params.quizId}/live-results`);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Mock live results data
  const liveResults = {
    1: { count: 12, percentage: 80 },
    2: { count: 0, percentage: 0 },
    3: { count: 3, percentage: 6 },
    4: { count: 7, percentage: 14 }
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

      <div className="max-w-7xl mx-auto px-6 py-8 relative">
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

        {/* Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <Link href="/demo">
            <Button variant="outline" size="sm" className="h-7 px-3 text-xs rounded-lg">
              <Play className="w-3 h-3 mr-1" />
              Demo
            </Button>
          </Link>
          <Button
            onClick={handlePreviousQuestion}
            variant="outline"
            size="sm"
            className="h-7 px-3 text-xs rounded-lg"
            disabled={currentQuestionIndex === 0}
          >
            <ChevronLeft className="w-3 h-3 mr-1" />
            Previous
          </Button>
          
          <div className="px-4 py-1 bg-neutral-100 rounded text-sm font-medium">
            {currentQuestionIndex + 1} / {quizSession.questions.length}
          </div>
          
          <Button
            onClick={handleSkipToNext}
            variant="outline"
            size="sm"
            className="h-7 px-3 text-xs rounded-lg"
          >
            {isLastQuestion ? "Finish Quiz" : "Skip to Next"}
            <ChevronRightIcon className="w-3 h-3 ml-1" />
          </Button>
        </div>

        {/* Question Complete Overlay */}
        {isQuestionComplete && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-2xl p-8 text-center max-w-md mx-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-green-600 text-2xl">✓</span>
              </div>
              <h3 className="text-2xl font-semibold text-neutral-900 mb-2">
                Question Complete!
              </h3>
              <p className="text-neutral-600 mb-4">
                {isLastQuestion 
                  ? "Moving to quiz summary..." 
                  : "Moving to next question..."
                }
              </p>
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto"></div>
            </div>
          </div>
        )}

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-5xl font-semibold text-neutral-900 mb-8">
            Q{currentQuestion.id}: {currentQuestion.text}
          </h2>

          {/* Answer Options */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentQuestion.options.map((option, index) => {
              const result = liveResults[option.id as keyof typeof liveResults];
              const isSelected = showLiveResults && result && result.count > 0;
              
              return (
                <Card
                  key={option.id}
                  className={`bg-white border-2 rounded-3xl transition-all duration-200 ${
                    isSelected 
                      ? "border-sky-500 bg-sky-50" 
                      : "border-neutral-200 hover:border-neutral-300"
                  }`}
                >
                  <CardContent className="p-8">
                    <div className="flex items-start gap-6">
                      {/* Radio Button */}
                      <div className="w-12 h-12 bg-white border-2 border-neutral-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <div className="w-8 h-8 bg-white border border-neutral-200 rounded-full"></div>
                      </div>
                      
                      {/* Option Text */}
                      <div className="flex-1">
                        <p className="text-2xl font-semibold text-neutral-900 leading-tight">
                          {option.text}
                        </p>
                      </div>
                      
                      {/* Live Results */}
                      {showLiveResults && result && (
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <Badge className="bg-sky-500 text-white text-sm px-3 py-1">
                            {result.count}
                          </Badge>
                          <Badge className="bg-sky-500 text-white text-sm px-3 py-1 flex items-center gap-1">
                            {result.percentage}%
                            <ChevronRightIcon className="w-3 h-3" />
                          </Badge>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Live Results Toggle */}
        <div className="flex justify-center mb-8">
          <Card className="bg-white border-neutral-200 shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  {showLiveResults ? (
                    <Eye className="w-4 h-4 text-neutral-900" />
                  ) : (
                    <EyeOff className="w-4 h-4 text-neutral-900" />
                  )}
                  <div>
                    <p className="font-medium text-neutral-900">
                      Live Results {showLiveResults ? "Visible" : "Hidden"}
                    </p>
                    <p className="text-sm text-neutral-500">
                      {showLiveResults ? "Would you like to hide them?" : "Would you like to reveal them?"}
                    </p>
                  </div>
                </div>
                <Button
                  onClick={handleToggleLiveResults}
                  variant="outline"
                  className="h-9 px-4 rounded-lg bg-neutral-200 hover:bg-neutral-300"
                >
                  {showLiveResults ? "Hide" : "Reveal"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Status Messages */}
        <div className="text-center mb-8">
          <p className="text-2xl text-neutral-500">
            Waiting on {quizSession.studentsJoined - studentsAnswered} more students...
          </p>
        </div>

        {/* Timer - Positioned in top-right */}
        <div className="absolute top-32 right-8">
          <div className="relative">
            {/* Timer Circle */}
            <div className="w-48 h-48 border-4 border-sky-500 border-dashed rounded-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-semibold text-sky-500 mb-2">
                  {formatTime(timeRemaining)}
                </div>
                <Button
                  onClick={handleTogglePause}
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 rounded-lg text-sky-500 hover:text-sky-600"
                >
                  {isPaused ? (
                    <Play className="w-8 h-8" />
                  ) : (
                    <Pause className="w-8 h-8" />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}