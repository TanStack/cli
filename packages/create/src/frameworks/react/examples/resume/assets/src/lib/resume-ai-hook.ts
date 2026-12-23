import { fetchServerSentEvents, useChat } from '@tanstack/ai-react'

export const useResumeChat = () =>
  useChat({
    threadId: 'resume-assistant',
    connection: fetchServerSentEvents('/api/resume-chat'),
  })

export type ResumeChatMessages = ReturnType<typeof useResumeChat>['messages']
