'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Send } from "lucide-react";
import { ScrollArea } from '../ui/scroll-area';

type Message = {
    sender: 'user' | 'ai';
    text: string;
}

export function AiCoach() {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'ai', text: "Hello! How can I help you train today?" }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        const userMessage: Message = { sender: 'user', text: input };
        setMessages(prev => [...prev, userMessage]);

        // Mock AI response
        setTimeout(() => {
            let aiResponseText = "I'm sorry, I'm not sure how to answer that yet.";
            if (input.toLowerCase().includes('snack')) {
                aiResponseText = "A great high-protein snack is a handful of almonds or a cup of Greek yogurt.";
            } else if (input.toLowerCase().includes('alternative')) {
                aiResponseText = "Instead of push-ups, you can try incline push-ups against a wall or bench. They are easier on the shoulders.";
            }
            const aiMessage: Message = { sender: 'ai', text: aiResponseText };
            setMessages(prev => [...prev, aiMessage]);
        }, 1000);

        setInput('');
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Bot /> AI Coach</CardTitle>
                <CardDescription>Ask for quick fitness or diet advice.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col h-[400px]">
                <ScrollArea className="flex-1 mb-4 pr-4">
                    <div className="space-y-4">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex items-end gap-2 ${msg.sender === 'user' ? 'justify-end' : ''}`}>
                                {msg.sender === 'ai' && <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground flex-shrink-0"><Bot size={16} /></div>}
                                <div className={`max-w-[80%] p-3 rounded-lg ${msg.sender === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                                    <p className="text-sm">{msg.text}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
                <div className="flex gap-2">
                    <Input 
                        placeholder="e.g., High-protein snack?" 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button onClick={handleSend}><Send size={16}/></Button>
                </div>
            </CardContent>
        </Card>
    );
}
