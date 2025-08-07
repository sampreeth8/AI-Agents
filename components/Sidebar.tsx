"use client";
import { NavigationContext } from "../lib/NavigationProvider";
import { cn } from "../lib/utils";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { PlusIcon } from "@radix-ui/react-icons";
import { useMutation, useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Id } from "@/convex/_generated/dataModel";
import ChatRow from "./ChatRow";
// Removed unused import as 'Id' is not exported from "convex/values".

function Sidebar() {
  const router = useRouter();
  const { closeMobileNav, isMobileNavOpen } = useContext(NavigationContext);

  const chats = useQuery(api.chats.listChats);
  const createChat = useMutation(api.chats.createChat);
  const deleteChat = useMutation(api.chats.deleteChat);

  const handleNewChat = async () => {
    const chatId = await createChat({ title: "New chat" });
    router.push(`/dashboard/chat/${chatId}`);
    closeMobileNav();
  };

  const handleDeleteChat = async (chatId: Id<"chats">) => {
    await deleteChat({ id: chatId });
    // If we're currently viewing this chat, redirect to dashboard
    if (window.location.pathname.includes(chatId)) {
      router.push("/dashboard");
    }
  };

  return (
    <>
      {/* Mobile background overlay */}
      {isMobileNavOpen && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 md:hidden"
          onClick={closeMobileNav}
        />
      )}

      <div
        className={cn(
          "fixed md:inset-y-0 top-14 bottom-0 left-0 z-50 w-72 bg-white/90 border-r border-gray-200 shadow-md md:relative md:translate-x-0 md:top-0 transform transition-transform duration-300 ease-in-out flex flex-col",
          isMobileNavOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* New Chat Button */}
        <div className="p-4 border-b border-gray-200">
          <button
            onClick={handleNewChat}
            className="w-full flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-md py-2 text-sm font-medium shadow-sm hover:shadow transition-all"
          >
            <PlusIcon className="h-4 w-4" />
            New Chat
          </button>
        </div>

        {/* Chat list */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-transparent">
          {chats?.map((chat) => (
            <ChatRow key={chat._id} chat={chat} onDelete={handleDeleteChat} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Sidebar;
