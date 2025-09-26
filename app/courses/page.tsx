"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Plus, Users, BookOpen, GraduationCap, ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

// Mock data for courses
const courses = [
  {
    id: 1,
    title: "Human-Computer Interaction",
    quizzes: 5,
    students: 13,
    instructors: 2,
  },
  {
    id: 2,
    title: "Business & Professional Communication",
    quizzes: 5,
    students: 13,
    instructors: 2,
  },
  {
    id: 3,
    title: "Database Systems",
    quizzes: 5,
    students: 13,
    instructors: 2,
  },
  {
    id: 4,
    title: "Artificial Intelligence",
    quizzes: 5,
    students: 13,
    instructors: 2,
  },
  {
    id: 5,
    title: "Ethics",
    quizzes: 5,
    students: 13,
    instructors: 2,
  },
];

export default function CoursesPage() {
  const [isNewCourseModalOpen, setIsNewCourseModalOpen] = useState(false);
  const [courseTitle, setCourseTitle] = useState("");

  const handleCreateCourse = () => {
    if (courseTitle.trim()) {
      console.log("Creating new course:", courseTitle);
      // Here you would typically make an API call to create the course
      // For now, we'll just close the modal and reset the form
      setIsNewCourseModalOpen(false);
      setCourseTitle("");
      // You could also add the new course to the courses array here
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation Bar */}
      <nav className="bg-white border-b border-neutral-200 h-[88px] flex items-center justify-between px-5">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg"></div>
            </div>
            <h1 className="text-2xl font-medium text-black">Quizzy</h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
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
      </nav>

      {/* Main Content */}
      <div className="px-10 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-semibold text-neutral-900 mb-4 tracking-tight">
            Courses
          </h1>
          <p className="text-base text-neutral-700 max-w-3xl leading-relaxed">
            Aliqua culpa culpa ea ullamco occaecat exercitation sit pariatur pariatur nisi ut aliquip. 
            Eu ullamco mollit quis deserunt culpa ut amet nisi laboris quis.
          </p>
        </div>

        {/* Action Bar */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex gap-3">
            <Link href="/demo">
              <Button variant="outline" className="h-10 px-4 rounded-lg flex items-center gap-2">
                <Play className="w-4 h-4" />
                Demo Navigation
              </Button>
            </Link>
            <Link href="/demo-quiz">
              <Button variant="outline" className="h-10 px-4 rounded-lg flex items-center gap-2">
                <Play className="w-4 h-4" />
                Try Demo Quiz Flow
              </Button>
            </Link>
          </div>
          <Dialog open={isNewCourseModalOpen} onOpenChange={setIsNewCourseModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-orange-500 hover:bg-orange-600 text-white h-10 px-4 rounded-lg flex items-center gap-2">
                <Plus className="w-4 h-4" />
                New Course
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Course</DialogTitle>
                <DialogDescription>
                  Enter the details for your new course. You can add more information later.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="course-title" className="text-right">
                    Course Title
                  </Label>
                  <Input
                    id="course-title"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g., Introduction to Computer Science"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsNewCourseModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  onClick={handleCreateCourse}
                  disabled={!courseTitle.trim()}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  Create Course
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course) => (
            <Link key={course.id} href={`/courses/${course.id}`}>
              <Card className="bg-white border-neutral-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                <CardHeader className="pb-4">
                  <h3 className="text-lg font-medium text-neutral-900 leading-tight">
                    {course.title}
                  </h3>
                </CardHeader>
                <CardContent className="pt-0">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <Badge variant="secondary" className="bg-sky-200 text-neutral-900 px-2 py-1 text-xs">
                      <BookOpen className="w-3 h-3 mr-1" />
                      {course.quizzes} Quizzes
                    </Badge>
                    <Badge variant="secondary" className="bg-sky-200 text-neutral-900 px-2 py-1 text-xs">
                      <Users className="w-3 h-3 mr-1" />
                      {course.students} Students
                    </Badge>
                    <Badge variant="secondary" className="bg-sky-200 text-neutral-900 px-2 py-1 text-xs">
                      <GraduationCap className="w-3 h-3 mr-1" />
                      {course.instructors} Instructors
                    </Badge>
                  </div>
                  <div className="flex justify-end">
                    <Button variant="outline" size="sm" className="h-8 w-8 p-0 rounded-lg">
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
