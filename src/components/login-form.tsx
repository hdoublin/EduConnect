"use client"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Briefcase, Shield } from "lucide-react"
import Link from "next/link"

export function LoginForm() {
  return (
    <Tabs defaultValue="parent" className="w-full max-w-md">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="parent">
          <Users className="mr-2 h-4 w-4" /> Parent
        </TabsTrigger>
        <TabsTrigger value="teacher">
          <Briefcase className="mr-2 h-4 w-4" /> Teacher
        </TabsTrigger>
        <TabsTrigger value="admin">
          <Shield className="mr-2 h-4 w-4" /> Admin
        </TabsTrigger>
      </TabsList>
      <TabsContent value="parent">
        <Card>
          <CardHeader>
            <CardTitle>Parent Login</CardTitle>
            <CardDescription>
              Access your child's profile and communicate with teachers.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="parent-email">Email</Label>
              <Input id="parent-email" type="email" placeholder="you@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="parent-password">Password</Label>
              <Input id="parent-password" type="password" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" asChild>
                <Link href="/dashboard">Login</Link>
            </Button>
            <Button variant="link" size="sm" className="w-full text-muted-foreground">
              Forgot password?
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="teacher">
        <Card>
          <CardHeader>
            <CardTitle>Teacher Login</CardTitle>
            <CardDescription>
              Manage your students, post homework, and send messages.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="teacher-email">Email</Label>
              <Input id="teacher-email" type="email" placeholder="you@school.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="teacher-password">Password</Label>
              <Input id="teacher-password" type="password" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" asChild>
                <Link href="/dashboard">Login</Link>
            </Button>
             <Button variant="link" size="sm" className="w-full text-muted-foreground">
              Forgot password?
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
      <TabsContent value="admin">
        <Card>
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
            <CardDescription>
              Oversee the platform, manage users, and assign roles.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-email">Email</Label>
              <Input id="admin-email" type="email" placeholder="admin@school.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="admin-password">Password</Label>
              <Input id="admin-password" type="password" />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button className="w-full" asChild>
                <Link href="/dashboard">Login</Link>
            </Button>
             <Button variant="link" size="sm" className="w-full text-muted-foreground">
              Forgot password?
            </Button>
          </CardFooter>
        </Card>
      </TabsContent>
    </Tabs>
  )
}
