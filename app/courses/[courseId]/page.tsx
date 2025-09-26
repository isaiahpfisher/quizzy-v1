"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronRight, Play, Download, ArrowUpDown, CheckCircle, Clock, Search, User, UserCheck, UserX, Download as ExportIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useMemo } from "react";

// Mock data for quizzes
const quizzes = [
  {
    id: 1,
    name: "Week 7 Quiz",
    status: "Upcoming",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Launch"
  },
  {
    id: 2,
    name: "Week 8 Quiz",
    status: "Upcoming",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Launch"
  },
  {
    id: 3,
    name: "Week 9 Quiz",
    status: "Upcoming",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Launch"
  },
  {
    id: 4,
    name: "Week 10 Quiz",
    status: "Upcoming",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Launch"
  },
  {
    id: 5,
    name: "Week 11 Quiz",
    status: "Upcoming",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Launch"
  },
  {
    id: 6,
    name: "Week 1 Quiz",
    status: "Complete",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Export"
  },
  {
    id: 7,
    name: "Week 1 Quiz",
    status: "Complete",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Export"
  },
  {
    id: 8,
    name: "Week 1 Quiz",
    status: "Complete",
    graded: "Yes",
    anonymous: "No",
    autoAdvance: "Yes (30s)",
    action: "Export"
  }
];

// Mock data for students
const students = [
  {
    id: 1,
    name: "Isaiah Fisher",
    email: "isaiah.fisher@eagles.oc.edu",
    status: "Enrolled",
    quizParticipation: "8/11",
    grade: "94%"
  },
  {
    id: 2,
    name: "Grant Klein",
    email: "grant.klein@eagles.oc.edu",
    status: "Enrolled",
    quizParticipation: "8/11",
    grade: "94%"
  },
  {
    id: 3,
    name: "Jaxen Roden",
    email: "jaxen.roden@eagles.oc.edu",
    status: "Enrolled",
    quizParticipation: "8/11",
    grade: "94%"
  },
  {
    id: 4,
    name: "Gus Cordero",
    email: "gus.cordero@eagles.oc.edu",
    status: "Enrolled",
    quizParticipation: "8/11",
    grade: "94%"
  },
  {
    id: 5,
    name: "Johnny Doe",
    email: "johnny.doe@eagles.oc.edu",
    status: "Enrolled",
    quizParticipation: "8/11",
    grade: "94%"
  },
  {
    id: 6,
    name: "James Doe",
    email: "james.doe@eagles.oc.edu",
    status: "Dropped",
    quizParticipation: "8/11",
    grade: "94%"
  },
  {
    id: 7,
    name: "Jessica Doe",
    email: "jessica.doe@eagles.oc.edu",
    status: "Withdrawn",
    quizParticipation: "8/11",
    grade: "94%"
  }
];

// Mock data for instructors
const instructors = [
  {
    id: 1,
    name: "Daniel Griffin",
    email: "daniel.griffin@oc.edu",
    role: "Professor",
    avatar: "/avatar.png"
  },
  {
    id: 2,
    name: "Student Guy",
    email: "student.guy@oc.edu",
    role: "Teaching Assistant",
    avatar: "/avatar.png"
  }
];

interface CourseDetailPageProps {
  params: {
    courseId: string;
  };
}

export default function CourseDetailPage({ params }: CourseDetailPageProps) {
  const courseId = params.courseId;
  
  // Filter states
  const [quizSearchTerm, setQuizSearchTerm] = useState("");
  const [quizStatusFilter, setQuizStatusFilter] = useState("all");
  const [studentSearchTerm, setStudentSearchTerm] = useState("");
  const [studentStatusFilter, setStudentStatusFilter] = useState("all");
  
  // Mock course data - in a real app, this would be fetched based on courseId
  const course = {
    id: courseId,
    name: "Human-Computer Interaction",
    description: "Occaecat laborum ex proident excepteur aute minim.",
    quizCount: 5,
    studentCount: 13
  };

  // Filter quizzes based on search term and status
  const filteredQuizzes = useMemo(() => {
    return quizzes.filter(quiz => {
      const matchesSearch = quiz.name.toLowerCase().includes(quizSearchTerm.toLowerCase());
      const matchesStatus = quizStatusFilter === "all" || 
        (quizStatusFilter === "upcoming" && quiz.status === "Upcoming") ||
        (quizStatusFilter === "complete" && quiz.status === "Complete");
      return matchesSearch && matchesStatus;
    });
  }, [quizSearchTerm, quizStatusFilter]);

  // Filter students based on search term and status
  const filteredStudents = useMemo(() => {
    return students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(studentSearchTerm.toLowerCase()) ||
                           student.email.toLowerCase().includes(studentSearchTerm.toLowerCase());
      const matchesStatus = studentStatusFilter === "all" || 
        (studentStatusFilter === "enrolled" && student.status === "Enrolled") ||
        (studentStatusFilter === "dropped" && student.status === "Dropped") ||
        (studentStatusFilter === "withdrawn" && student.status === "Withdrawn");
      return matchesSearch && matchesStatus;
    });
  }, [studentSearchTerm, studentStatusFilter]);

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
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-6">
          <Link href="/courses" className="text-sm text-neutral-500 hover:text-neutral-700">
            Courses
          </Link>
          <ChevronRight className="w-4 h-4 text-neutral-400" />
          <span className="text-sm font-medium text-neutral-900">{course.name}</span>
        </div>

        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-semibold text-neutral-900 mb-2 tracking-tight">
            {course.name}
          </h1>
          <p className="text-sm text-neutral-500 max-w-2xl">
            {course.description}
          </p>
        </div>

        {/* Instructor Cards */}
        <div className="mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {instructors.map((instructor) => (
              <Card key={instructor.id} className="bg-white border-neutral-200 shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center">
                      <Image
                        src={instructor.avatar}
                        alt={instructor.name}
                        width={64}
                        height={64}
                        className="rounded-full"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-neutral-900 mb-1">
                        {instructor.name}
                      </h3>
                      <p className="text-sm text-neutral-500 mb-3">
                        {instructor.email}
                      </p>
                      <Badge 
                        variant="secondary" 
                        className={
                          instructor.role === "Professor" 
                            ? "bg-blue-100 text-blue-900" 
                            : "bg-neutral-200 text-neutral-900"
                        }
                      >
                        {instructor.role}
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-8">
          <Tabs defaultValue="quizzes" className="w-full">
            <TabsList className="bg-neutral-100 p-1 rounded-xl">
              <TabsTrigger 
                value="quizzes" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Quizzes</span>
                  <Badge variant="secondary" className="bg-sky-200 text-neutral-900 text-xs">
                    {course.quizCount}
                  </Badge>
                </div>
              </TabsTrigger>
              <TabsTrigger 
                value="students" 
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Students</span>
                  <Badge variant="secondary" className="bg-neutral-200 text-neutral-900 text-xs">
                    {course.studentCount}
                  </Badge>
                </div>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="quizzes" className="mt-6">
              {/* Quiz Filters */}
              <div className="flex gap-4 mb-6">
                <div className="flex-1 max-w-sm">
                  <Input 
                    placeholder="Search Quizzes" 
                    className="h-9 px-4 rounded-lg"
                    value={quizSearchTerm}
                    onChange={(e) => setQuizSearchTerm(e.target.value)}
                  />
                </div>
                <div className="w-64">
                  <Select value={quizStatusFilter} onValueChange={setQuizStatusFilter}>
                    <SelectTrigger className="h-9 px-4 rounded-lg">
                      <Clock className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Filter by Quiz Status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Quizzes</SelectItem>
                      <SelectItem value="upcoming">Upcoming</SelectItem>
                      <SelectItem value="complete">Complete</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Link href={`/courses/${courseId}/quizzes/new`}>
                  <Button className="bg-orange-500 hover:bg-orange-600 text-white h-9 px-4 rounded-lg">
                    <CheckCircle className="w-4 h-4 mr-2" />
                    New Quiz
                  </Button>
                </Link>
              </div>

              {/* Quizzes Table */}
              <Card className="bg-white border-neutral-200 shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="border-neutral-200">
                      <TableHead className="w-12">
                        <Checkbox />
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Status
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Name
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Graded
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Anonymous
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Auto-Advance
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="w-32"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {quizzes.map((quiz) => (
                      <TableRow key={quiz.id} className="border-neutral-200">
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="secondary" 
                            className={`${
                              quiz.status === "Complete" 
                                ? "bg-neutral-200 text-neutral-900" 
                                : "bg-sky-200 text-neutral-900"
                            }`}
                          >
                            {quiz.status === "Complete" ? (
                              <CheckCircle className="w-3 h-3 mr-1" />
                            ) : (
                              <Clock className="w-3 h-3 mr-1" />
                            )}
                            {quiz.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">
                          <Link 
                            href={`/courses/${courseId}/quizzes/${quiz.id}`}
                            className="hover:text-orange-600 transition-colors"
                          >
                            {quiz.name}
                          </Link>
                        </TableCell>
                        <TableCell>{quiz.graded}</TableCell>
                        <TableCell>{quiz.anonymous}</TableCell>
                        <TableCell>{quiz.autoAdvance}</TableCell>
                        <TableCell>
                          <Link href={quiz.action === "Launch" ? `/courses/${courseId}/quizzes/${quiz.id}/launch` : `/courses/${courseId}/quizzes/${quiz.id}`}>
                            <Button 
                              variant="outline" 
                              size="sm"
                              className="h-7 px-3 text-xs rounded-lg hover:bg-orange-50 hover:border-orange-200"
                            >
                              {quiz.action === "Launch" ? (
                                <Play className="w-3 h-3 mr-1" />
                              ) : (
                                <Download className="w-3 h-3 mr-1" />
                              )}
                              {quiz.action}
                            </Button>
                          </Link>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>

              {/* Pagination */}
              <div className="flex justify-end mt-6">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg">
                    <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 bg-white border-neutral-200">
                      1
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      2
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      3
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      4
                    </Button>
                    <div className="w-9 h-9 flex items-center justify-center">
                      <span className="text-neutral-400">...</span>
                    </div>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      10
                    </Button>
                  </div>
                  <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg">
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="students" className="mt-6">
              {/* Students Table */}
              <Card className="bg-white border-neutral-200 shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="border-neutral-200">
                      <TableHead className="w-12">
                        <Checkbox />
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Status
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Name
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Email
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Quiz Participation
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="text-left">
                        <div className="flex items-center gap-2">
                          Grade
                          <ArrowUpDown className="w-4 h-4 text-neutral-400" />
                        </div>
                      </TableHead>
                      <TableHead className="w-32"></TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => (
                      <TableRow key={student.id} className="border-neutral-200">
                        <TableCell>
                          <Checkbox />
                        </TableCell>
                        <TableCell>
                          <Badge 
                            variant="secondary" 
                            className={`${
                              student.status === "Enrolled" 
                                ? "bg-sky-200 text-neutral-900" 
                                : student.status === "Dropped"
                                ? "bg-red-100 text-red-900"
                                : "bg-neutral-200 text-neutral-900"
                            }`}
                          >
                            {student.status === "Enrolled" ? (
                              <UserCheck className="w-3 h-3 mr-1" />
                            ) : student.status === "Dropped" ? (
                              <UserX className="w-3 h-3 mr-1" />
                            ) : (
                              <User className="w-3 h-3 mr-1" />
                            )}
                            {student.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-medium">{student.name}</TableCell>
                        <TableCell className="text-neutral-500">{student.email}</TableCell>
                        <TableCell>{student.quizParticipation}</TableCell>
                        <TableCell>{student.grade}</TableCell>
                        <TableCell>
                          <Button 
                            variant="outline" 
                            size="sm"
                            className="h-7 px-3 text-xs rounded-lg"
                          >
                            <ExportIcon className="w-3 h-3 mr-1" />
                            Export All Quiz Results
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Card>

              {/* Pagination */}
              <div className="flex justify-end mt-6">
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg">
                    <ChevronRight className="w-4 h-4 mr-1 rotate-180" />
                    Previous
                  </Button>
                  <div className="flex items-center gap-1">
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 bg-white border-neutral-200">
                      1
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      2
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      3
                    </Button>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      4
                    </Button>
                    <div className="w-9 h-9 flex items-center justify-center">
                      <span className="text-neutral-400">...</span>
                    </div>
                    <Button variant="outline" size="sm" className="h-9 w-9 p-0 rounded-lg">
                      10
                    </Button>
                  </div>
                  <Button variant="outline" size="sm" className="h-9 px-4 rounded-lg">
                    Next
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
