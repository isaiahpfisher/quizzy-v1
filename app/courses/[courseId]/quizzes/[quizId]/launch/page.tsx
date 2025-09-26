"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  ChevronRight, 
  Play, 
  ListOrdered, 
  CheckCircle, 
  Users,
  QrCode
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";

// Mock data for quiz launch
const quiz = {
  id: 1,
  title: "Ch. 1-2 Design Book Reading",
  description: "Minim proident minim aliquip amet dolor ullamco sit consequat qui elit anim tempor pariatur in voluptate. Ex cillum sunt anim do irure minim in id ex. Eiusmod mollit laborum quis sunt.",
  courseName: "Human-Computer Interaction",
  joinCode: "148210", // 6-digit join code
  questions: 16,
  graded: true,
  studentsJoined: 16,
  totalStudents: 20,
  status: "Waiting for Students"
};

// Mock data for joined students
const joinedStudents = [
  "Example Student 1",
  "Example Student 2", 
  "Example Student 3",
  "Example Student 4",
  "Example Student 5",
  "Example Student 6",
  "Example Student 7",
  "Example Student 8",
  "Example Student 9"
];

export default function QuizLaunchPage({ params }: { params: { courseId: string; quizId: string } }) {
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [joinCode, setJoinCode] = useState(quiz.joinCode);

  // Generate a simple QR code placeholder (in a real app, you'd use a QR code library)
  const qrCodeUrl = `https://quizzy.app/join/${joinCode}`;

  const handleStartQuiz = () => {
    setIsQuizStarted(true);
    console.log("Starting quiz...");
    // Redirect to the live quiz session
    window.location.href = `/courses/${params.courseId}/quizzes/${params.quizId}/live`;
  };

  // Simulate students joining (in a real app, this would be real-time updates)
  useEffect(() => {
    const interval = setInterval(() => {
      // This would be replaced with real-time updates from your backend
      console.log("Checking for new students...");
    }, 2000);

    return () => clearInterval(interval);
  }, []);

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
          <span>{quiz.courseName}</span>
          <ChevronRight className="w-4 h-4" />
          <Link href={`/courses/${params.courseId}`} className="hover:text-neutral-700">Quizzes</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-500">{quiz.title}</span>
          <ChevronRight className="w-4 h-4" />
          <span className="text-neutral-900 font-medium">Launch</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h1 className="text-5xl font-semibold text-neutral-900 mb-4">
                {quiz.title}
              </h1>
              <p className="text-neutral-500 text-lg max-w-2xl">
                {quiz.description}
              </p>
            </div>
            
            {/* Action Buttons */}
            <div className="ml-8 flex gap-3">
              <Link href="/demo">
                <Button variant="outline" className="h-10 px-4 rounded-lg">
                  <Play className="w-4 h-4 mr-2" />
                  Demo Nav
                </Button>
              </Link>
              <Button
                onClick={handleStartQuiz}
                disabled={isQuizStarted}
                className="bg-orange-500 hover:bg-orange-600 text-white h-10 px-6 rounded-lg"
              >
                <Play className="w-4 h-4 mr-2" />
                {isQuizStarted ? "Quiz Started" : "Start Quiz"}
              </Button>
            </div>
          </div>
        </div>

        {/* Join Instructions */}
        <div className="flex gap-8 mb-12">
          {/* QR Code Section */}
          <div className="flex-shrink-0">
            <Card className="bg-white border-neutral-200 shadow-sm p-6">
              <CardContent className="p-0">
                <div className="text-center">
                  <div className="w-72 h-72 bg-white border-2 border-neutral-200 rounded-lg flex items-center justify-center mb-4">
                    {/* QR Code Placeholder - in a real app, you'd use a QR code library */}
                    <div className="w-64 h-64 bg-neutral-100 rounded-lg flex items-center justify-center">
                      <QrCode className="w-32 h-32 text-neutral-400" />
                    </div>
                  </div>
                  <p className="text-sm text-neutral-600">
                    Students can scan this QR code to join
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Join Code Section */}
          <div className="flex-1">
            <Card className="bg-white border-neutral-200 shadow-sm p-8">
              <CardContent className="p-0">
                <div className="text-center">
                  <h3 className="text-2xl font-semibold text-neutral-900 mb-6">
                    Join Code
                  </h3>
                  
                  {/* Large Join Code Display */}
                  <div className="flex items-center justify-center gap-4 mb-8">
                    {joinCode.split('').map((digit, index) => (
                      <div
                        key={index}
                        className="w-16 h-16 bg-white border-2 border-neutral-300 rounded-lg flex items-center justify-center text-3xl font-normal text-neutral-900"
                      >
                        {digit}
                      </div>
                    ))}
                  </div>

                  <p className="text-lg text-neutral-600 mb-4">
                    Students can enter this code at quizzy.app/join
                  </p>
                  
                  <div className="bg-neutral-100 rounded-lg p-4">
                    <p className="text-sm text-neutral-700 font-mono">
                      {qrCodeUrl}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quiz Information Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-sky-100 border-sky-500 border-2 rounded-2xl">
            <CardContent className="p-6 text-center">
              <ListOrdered className="w-12 h-12 text-neutral-900 mx-auto mb-4" />
              <h3 className="text-2xl font-medium text-neutral-900">
                {quiz.questions} Questions
              </h3>
            </CardContent>
          </Card>

          <Card className="bg-sky-100 border-sky-500 border-2 rounded-2xl">
            <CardContent className="p-6 text-center">
              <CheckCircle className="w-12 h-12 text-neutral-900 mx-auto mb-4" />
              <h3 className="text-2xl font-medium text-neutral-900">
                {quiz.graded ? "Graded Quiz" : "Practice Quiz"}
              </h3>
            </CardContent>
          </Card>

          <Card className="bg-sky-100 border-sky-500 border-2 rounded-2xl">
            <CardContent className="p-6 text-center">
              <Users className="w-12 h-12 text-neutral-900 mx-auto mb-4" />
              <h3 className="text-2xl font-medium text-neutral-900">
                {quiz.studentsJoined} Students Joined
              </h3>
            </CardContent>
          </Card>
        </div>

        {/* Joined Students List */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900 mb-6">
            Students Who Have Joined ({quiz.studentsJoined})
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {joinedStudents.map((student, index) => (
              <Card key={index} className="bg-white border-neutral-200 shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <span className="text-orange-600 font-medium text-sm">
                        {student.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <span className="text-lg text-neutral-900">{student}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {quiz.studentsJoined < quiz.totalStudents && (
            <div className="mt-6 text-center">
              <p className="text-neutral-500">
                Waiting for {quiz.totalStudents - quiz.studentsJoined} more students to join...
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4">
          <Button
            onClick={handleStartQuiz}
            disabled={isQuizStarted}
            className="bg-orange-500 hover:bg-orange-600 text-white text-lg font-medium px-8 py-3 rounded-lg h-12"
          >
            <Play className="w-5 h-5 mr-2" />
            {isQuizStarted ? "Quiz Started" : "Start Quiz"}
          </Button>
          
          <Button
            variant="outline"
            className="text-lg font-medium px-8 py-3 rounded-lg h-12 border-2"
            onClick={() => window.location.reload()}
          >
            Refresh Students
          </Button>
        </div>
      </div>
    </div>
  );
}
