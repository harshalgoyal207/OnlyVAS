"use client";

import { useState } from "react";
import { Search, Send, MoreVertical, Paperclip, Image as ImageIcon, CheckCircle2 } from "lucide-react";

export default function MessagesPage() {
  const [selectedChat, setSelectedChat] = useState(0);

  const chats = [
    { id: 0, name: "MrBeast Philanthropy", role: "Lead Editor", time: "10:42 AM", unread: 2, online: true, lastMsg: "Can you share the final cut for review?" },
    { id: 1, name: "Night Media", role: "Thumbnail Designer", time: "Yesterday", unread: 0, online: false, lastMsg: "Thanks, the revisions look great!" },
    { id: 2, name: "Colin and Samir", role: "Shorts Editor", time: "Mon", unread: 0, online: true, lastMsg: "Let's hop on a call to discuss the strategy." }
  ];

  return (
    <div className="h-[calc(100vh-8rem)] flex rounded-2xl border border-border bg-dark/50 overflow-hidden shadow-2xl">
      {/* Sidebar List */}
      <div className="w-80 border-r border-border flex flex-col bg-background/30 backdrop-blur-md">
        <div className="p-4 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search messages..." 
              className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto">
          {chats.map((chat, i) => (
            <div 
              key={chat.id} 
              onClick={() => setSelectedChat(chat.id)}
              className={`p-4 border-b border-border cursor-pointer transition-colors ${selectedChat === chat.id ? 'bg-primary/10 border-l-2 border-l-primary' : 'hover:bg-white/5 border-l-2 border-l-transparent'}`}
            >
              <div className="flex justify-between items-start mb-1">
                <div className="font-semibold text-foreground text-sm truncate pr-2">{chat.name}</div>
                <div className="text-xs text-muted-foreground whitespace-nowrap">{chat.time}</div>
              </div>
              <div className="text-xs text-primary font-medium mb-1">{chat.role}</div>
              <div className="flex justify-between items-center">
                <div className="text-xs text-muted-foreground truncate pr-4">{chat.lastMsg}</div>
                {chat.unread > 0 && (
                  <div className="w-4 h-4 rounded-full bg-primary text-[10px] text-white flex items-center justify-center font-bold">
                    {chat.unread}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-background/20 backdrop-blur-sm relative">
        {/* Chat Header */}
        <div className="h-16 border-b border-border flex items-center justify-between px-6 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center border border-primary/30 relative">
              <span className="text-primary font-bold text-sm">MB</span>
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-success rounded-full border-2 border-background" />
            </div>
            <div>
              <div className="font-semibold text-foreground text-sm flex items-center gap-1">
                MrBeast Philanthropy <CheckCircle2 className="w-3 h-3 text-primary" />
              </div>
              <div className="text-xs text-muted-foreground">Lead Editor Position</div>
            </div>
          </div>
          <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/10">
            <MoreVertical className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          <div className="flex flex-col gap-1 items-start">
            <div className="text-xs text-muted-foreground ml-2 mb-1">Yesterday, 2:30 PM</div>
            <div className="bg-white/10 text-foreground px-4 py-2.5 rounded-2xl rounded-tl-none text-sm max-w-[80%] border border-white/5">
              Hi Alex! Thanks for applying. Your portfolio is incredibly impressive. We were wondering if you had experience editing long-form documentary style content?
            </div>
          </div>
          
          <div className="flex flex-col gap-1 items-end">
            <div className="text-xs text-muted-foreground mr-2 mb-1">Yesterday, 3:15 PM</div>
            <div className="bg-primary text-white px-4 py-2.5 rounded-2xl rounded-tr-none text-sm max-w-[80%] shadow-glow">
              Hi there! Yes, absolutely. In fact, 70% of my recent work with Night Media was exactly that style. I've attached a link to a recent project below.
            </div>
          </div>

          <div className="flex flex-col gap-1 items-start">
            <div className="text-xs text-muted-foreground ml-2 mb-1">Today, 10:42 AM</div>
            <div className="bg-white/10 text-foreground px-4 py-2.5 rounded-2xl rounded-tl-none text-sm max-w-[80%] border border-white/5">
              Can you share the final cut for review?
            </div>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-border bg-white/5">
          <div className="flex items-center gap-2 bg-dark border border-white/10 rounded-xl p-2 focus-within:border-primary/50 transition-colors">
            <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
              <Paperclip className="w-5 h-5" />
            </button>
            <button className="p-2 text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-white/5">
              <ImageIcon className="w-5 h-5" />
            </button>
            <input 
              type="text" 
              placeholder="Type your message..." 
              className="flex-1 bg-transparent border-none outline-none text-sm text-foreground px-2"
            />
            <button className="p-2.5 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors shadow-glow group">
              <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
