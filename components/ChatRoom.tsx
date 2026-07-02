"use client";

import { useEffect, useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Message = {
  id: string;
  content: string;
  created_at: string;
  sender_id: string;
  profiles?: { full_name: string }[] | null;
};

export default function ChatRoom({
  channelId,
  initialMessages,
  currentUserId,
}: {
  channelId?: string;
  initialMessages: Message[];
  currentUserId: string;
}) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const supabase = createClient();
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!channelId) return;
    const channel = supabase
      .channel(`room-${channelId}`)
      .on("postgres_changes",
        { event: "INSERT", schema: "public", table: "messages", filter: `channel_id=eq.${channelId}` },
        (payload) => setMessages((prev) => [...prev, payload.new as Message])
      )
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [channelId, supabase]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!draft.trim() || !channelId) return;
    await supabase.from("messages").insert({
      channel_id: channelId,
      sender_id: currentUserId,
      content: draft.trim(),
    });
    setDraft("");
  }

  // Group messages by sender for a cleaner look
  return (
    <div className="flex flex-col h-[calc(100vh-160px)] bg-surface border border-border rounded-2xl overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex items-center justify-center text-secondary text-sm">
            No messages yet — say hi 👋
          </div>
        )}
        {messages.map((m, i) => {
          const isOwn = m.sender_id === currentUserId;
          const name = m.profiles?.[0]?.full_name ?? "Student";
          const prevMsg = messages[i - 1];
          const showName = !prevMsg || prevMsg.sender_id !== m.sender_id;

          return (
            <div key={m.id} className={`flex flex-col ${isOwn ? "items-end" : "items-start"}`}>
              {showName && !isOwn && (
                <p className="text-xs text-secondary font-mono mb-1 ml-1">{name}</p>
              )}
              <div className={`max-w-xs lg:max-w-md px-4 py-2.5 rounded-2xl text-sm ${
                isOwn
                  ? "bg-accent text-white rounded-br-sm"
                  : "bg-elevated border border-border text-primary rounded-bl-sm"
              }`}>
                {m.content}
              </div>
              <p className="text-xs text-secondary/50 font-mono mt-0.5 mx-1">
                {new Date(m.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
              </p>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="border-t border-border p-4">
        <form onSubmit={sendMessage} className="flex gap-3">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Message #general..."
            className="flex-1"
            onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(e); } }}
          />
          <button type="submit"
            disabled={!draft.trim()}
            className="bg-accent hover:bg-accent/90 disabled:opacity-40 text-white px-5 rounded-lg font-medium transition-all shrink-0">
            Send
          </button>
        </form>
      </div>
    </div>
  );
}
