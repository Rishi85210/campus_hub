import { createClient } from "@/lib/supabase/server";
import ChatRoom from "@/components/ChatRoom";

export default async function ChatPage() {
  const supabase = createClient();
  const { data: channels } = await supabase.from("channels").select("id, name").order("name");
  const general = channels?.find((c) => c.name === "general") ?? channels?.[0];
  const { data: messages } = await supabase
    .from("messages")
    .select("id, content, created_at, sender_id, profiles(full_name)")
    .eq("channel_id", general?.id)
    .order("created_at", { ascending: true })
    .limit(100);
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-6">
        <h1 className="font-display text-3xl font-bold text-primary">Chat</h1>
        <span className="font-mono text-sm text-accent bg-accentSoft border border-accent/30 px-3 py-1 rounded-full">
          #{general?.name ?? "general"}
        </span>
      </div>
      <ChatRoom
        channelId={general?.id}
        initialMessages={messages ?? []}
        currentUserId={user?.id ?? ""}
      />
    </div>
  );
}
