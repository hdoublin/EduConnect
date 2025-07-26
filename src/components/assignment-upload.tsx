import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { UploadCloud } from "lucide-react"

export function AssignmentUpload() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Upload Assignment</CardTitle>
        <CardDescription>Submit your completed assignment here.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="assignment-file">File</Label>
          <Input id="assignment-file" type="file" />
        </div>
        <Button className="w-full">
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload
        </Button>
      </CardContent>
    </Card>
  )
}
