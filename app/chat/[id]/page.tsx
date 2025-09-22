import { notFound } from "next/navigation"
import { getChatById } from "@/lib/chat-data"
import { ChatInterface } from "@/components/chat-interface"

interface ChatPageProps {
  params: {
    id: string
  }
}

export default function ChatPage({ params }: ChatPageProps) {
  const chat = getChatById(params.id)

  if (!chat) {
    notFound()
  }

  return <ChatInterface chat={chat} />
}
