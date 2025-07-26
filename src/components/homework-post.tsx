import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"

export function HomeworkPost() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Post Homework</CardTitle>
        <CardDescription>Create a new homework assignment for your students.</CardDescription>
      </CardHeader>
      <CardContent>
        <form className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" placeholder="e.g., Algebra Chapter 5" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" placeholder="Provide instructions for the assignment." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="attachment">Attachment</Label>
            <Input id="attachment" type="file" />
          </div>
          <Button type="submit" className="w-full">Post Assignment</Button>
        </form>
      </CardContent>
    </Card>
  )
}
