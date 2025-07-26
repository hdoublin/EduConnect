import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Send } from "lucide-react"

export function ChatInterface() {
  return (
    <Card className="flex flex-col h-[500px]">
      <CardHeader>
        <CardTitle className="font-headline">Chat</CardTitle>
        <CardDescription>Conversation with Mr. Smith</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col p-0">
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-4">
            <div className="flex items-end gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://placehold.co/40x40.png" alt="Mr. Smith" data-ai-hint="person teacher"/>
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
              <div className="rounded-lg bg-muted p-3 max-w-[75%]">
                <p className="text-sm">Hello! I wanted to check on Sarah's progress in math.</p>
              </div>
            </div>
            <div className="flex items-end gap-2 justify-end">
              <div className="rounded-lg bg-primary text-primary-foreground p-3 max-w-[75%]">
                <p className="text-sm">Hi there! Sarah is doing great. She scored an A on the last test.</p>
              </div>
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://placehold.co/40x40.png" alt="You" data-ai-hint="person parent"/>
                <AvatarFallback>YOU</AvatarFallback>
              </Avatar>
            </div>
            <div className="flex items-end gap-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://placehold.co/40x40.png" alt="Mr. Smith" data-ai-hint="person teacher"/>
                <AvatarFallback>MS</AvatarFallback>
              </Avatar>
              <div className="rounded-lg bg-muted p-3 max-w-[75%]">
                <p className="text-sm">That's wonderful to hear! Thanks for the update.</p>
              </div>
            </div>
          </div>
        </ScrollArea>
        <div className="p-4 border-t bg-background/95">
          <form className="flex gap-2">
            <Input placeholder="Type your message..." className="flex-1" />
            <Button type="submit" size="icon">
              <Send className="h-4 w-4" />
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  )
}
