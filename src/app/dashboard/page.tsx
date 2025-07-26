import { ChatInterface } from "@/components/chat-interface"
import { HomeworkPost } from "@/components/homework-post"
import { AssignmentUpload } from "@/components/assignment-upload"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bell, Calendar } from "lucide-react"

export default function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">Welcome back!</CardTitle>
            <CardDescription>Here's a quick overview of what's happening today.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>You have <span className="text-primary font-bold">3</span> new messages and <span className="text-primary font-bold">2</span> upcoming events.</p>
          </CardContent>
        </Card>
        <HomeworkPost />
        <AssignmentUpload />
      </div>
      <div className="lg:col-span-1 space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg font-medium font-headline">Notifications</CardTitle>
            <Bell className="h-5 w-5 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-2 rounded-full">
                  <Calendar className="h-5 w-5 text-primary"/>
                </div>
                <div>
                  <p className="font-medium">Parent-Teacher Meeting</p>
                  <p className="text-sm text-muted-foreground">Scheduled for tomorrow at 10:00 AM.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-accent/10 p-2 rounded-full">
                  <Bell className="h-5 w-5 text-accent-foreground"/>
                </div>
                <div>
                  <p className="font-medium">New Homework Assigned</p>
                  <p className="text-sm text-muted-foreground">Math assignment due Friday.</p>
                </div>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">View all notifications</Button>
          </CardContent>
        </Card>
        <ChatInterface />
      </div>
    </div>
  )
}
