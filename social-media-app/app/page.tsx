"use client";

import { useState, useRef } from "react";
import { 
  Heart, MessageCircle, Share2, Bookmark, MoreHorizontal, 
  Image as ImageIcon, Smile, Send, Trash2, Home as HomeIcon,
  Bell, Mail, User, Search, Hash
} from "lucide-react";

type ReactionType = "like" | "love" | "haha";
type Reactions = Record<ReactionType, number>;

type Comment = {
  id: number;
  user: string;
  text: string;
  timestamp: string;
};

type Post = {
  id: number;
  author: { name: string; handle: string; avatar: string };
  title: string;
  body: string;
  imageUrl?: string;
  reactions: Reactions;
  comments: Comment[];
  isBookmarked: boolean;
};

const reactionList: { type: ReactionType; icon: string; color: string }[] = [
  { type: "like", icon: "👍", color: "text-blue-500" },
  { type: "love", icon: "❤️", color: "text-red-500" },
  { type: "haha", icon: "😂", color: "text-yellow-500" },
];

export default function SocialApp() {
  // --- STATE ---
  const [feedPosts, setFeedPosts] = useState<Post[]>([
    {
      id: 1,
      author: { name: "Gemini AI", handle: "google_ai", avatar: "https://i.pravatar.cc/150?u=ai" },
      title: "The future is multimodal",
      body: "Just launched new capabilities! What do you think about AI generating videos from text? 🚀",
      imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      reactions: { like: 12, love: 5, haha: 2 },
      comments: [{ id: 101, user: "TechEnthusiast", text: "This is mind-blowing!", timestamp: "2m" }],
      isBookmarked: false,
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [inputImage, setInputImage] = useState("");
  const [activeTab, setActiveTab] = useState("For You");

  // --- ACTIONS ---
  const handleCreatePost = () => {
    if (!inputText.trim()) return;
    const newPost: Post = {
      id: Date.now(),
      author: { name: "Alex Johnson", handle: "alex123", avatar: "https://i.pravatar.cc/100" },
      title: "New Update",
      body: inputText,
      imageUrl: inputImage || undefined,
      reactions: { like: 0, love: 0, haha: 0 },
      comments: [],
      isBookmarked: false,
    };
    setFeedPosts([newPost, ...feedPosts]);
    setInputText("");
    setInputImage("");
  };

  const toggleBookmark = (id: number) => {
    setFeedPosts(posts => posts.map(p => p.id === id ? { ...p, isBookmarked: !p.isBookmarked } : p));
  };

  const handleReaction = (postId: number, type: ReactionType) => {
    setFeedPosts(posts => posts.map(p => 
      p.id === postId ? { ...p, reactions: { ...p.reactions, [type]: p.reactions[type] + 1 } } : p
    ));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex justify-center">
      
      {/* LEFT SIDEBAR (Twitter Style) */}
      <aside className="hidden md:flex flex-col w-64 p-4 border-r sticky top-0 h-screen">
        <div className="p-3 mb-4">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold text-2xl">G</div>
        </div>
        <nav className="space-y-2 flex-1">
          <SidebarItem icon={<HomeIcon />} label="Home" active />
          <SidebarItem icon={<Hash />} label="Explore" />
          <SidebarItem icon={<Bell />} label="Notifications" />
          <SidebarItem icon={<Mail />} label="Messages" />
          <SidebarItem icon={<Bookmark />} label="Bookmarks" />
          <SidebarItem icon={<User />} label="Profile" />
        </nav>
        <div className="mt-auto flex items-center gap-3 p-3 hover:bg-gray-100 rounded-full cursor-pointer">
          <img src="https://i.pravatar.cc/100" className="w-10 h-10 rounded-full" alt="avatar" />
          <div className="hidden lg:block">
            <p className="font-bold text-sm">Alex Johnson</p>
            <p className="text-gray-500 text-xs">@alex123</p>
          </div>
        </div>
      </aside>

      {/* MAIN FEED */}
      <main className="w-full max-w-xl border-r">
        {/* TOP NAV */}
        <div className="sticky top-0 bg-white/80 backdrop-blur-md border-b z-20">
          <div className="flex text-center font-semibold">
            {["For You", "Following"].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 hover:bg-gray-100 transition relative ${activeTab === tab ? "" : "text-gray-500"}`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-blue-500 rounded-full" />}
              </button>
            ))}
          </div>
        </div>

        {/* INPUT AREA */}
        <div className="p-4 border-b flex gap-4">
          <img src="https://i.pravatar.cc/100" className="w-12 h-12 rounded-full" />
          <div className="flex-1">
            <textarea
              className="w-full text-xl bg-transparent focus:outline-none resize-none"
              placeholder="What's happening?!"
              rows={2}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
            />
            {inputImage && (
              <div className="relative mt-2">
                <img src={inputImage} className="rounded-2xl w-full h-48 object-cover border" />
                <button onClick={() => setInputImage("")} className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded-full">×</button>
              </div>
            )}
            <div className="flex items-center justify-between mt-4 pt-3 border-t">
              <div className="flex text-blue-500 gap-3">
                <button onClick={() => setInputImage("https://picsum.photos/800/600")}><ImageIcon size={20}/></button>
                <button><Smile size={20}/></button>
              </div>
              <button 
                onClick={handleCreatePost}
                disabled={!inputText}
                className="bg-blue-500 text-white px-5 py-2 rounded-full font-bold disabled:opacity-50 hover:bg-blue-600 transition"
              >
                Post
              </button>
            </div>
          </div>
        </div>

        {/* FEED POSTS */}
        <div className="divide-y">
          {feedPosts.map((post) => (
            <div key={post.id} className="p-4 hover:bg-gray-50/50 transition cursor-pointer">
              <div className="flex gap-3">
                <img src={post.author.avatar} className="w-12 h-12 rounded-full" />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div className="flex gap-1 items-center">
                      <span className="font-bold hover:underline">{post.author.name}</span>
                      <span className="text-gray-500 text-sm">@{post.author.handle} · 1h</span>
                    </div>
                    <button className="text-gray-400 hover:text-blue-500"><MoreHorizontal size={18}/></button>
                  </div>
                  
                  <p className="mt-2 text-[15px] leading-relaxed">{post.body}</p>
                  
                  {post.imageUrl && (
                    <img src={post.imageUrl} className="mt-3 rounded-2xl border w-full object-cover max-h-96" />
                  )}

                  {/* ACTION BAR */}
                  <div className="flex justify-between mt-4 text-gray-500 max-w-md">
                    <div className="flex items-center gap-4">
                       <button className="flex items-center gap-1 hover:text-blue-500 transition group">
                         <div className="p-2 group-hover:bg-blue-50 rounded-full"><MessageCircle size={18}/></div>
                         <span className="text-xs">{post.comments.length}</span>
                       </button>
                       
                       <div className="relative group flex items-center">
                         <button className="flex items-center gap-1 hover:text-red-500 transition">
                           <div className="p-2 group-hover:bg-red-50 rounded-full"><Heart size={18}/></div>
                           <span className="text-xs">{post.reactions.like + post.reactions.love}</span>
                         </button>
                         {/* REACTION POPUP (Simplified) */}
                         <div className="hidden group-hover:flex absolute -top-10 left-0 bg-white shadow-xl border rounded-full px-2 py-1 gap-2">
                           {reactionList.map(r => (
                             <button key={r.type} onClick={() => handleReaction(post.id, r.type)} className="hover:scale-125 transition">{r.icon}</button>
                           ))}
                         </div>
                       </div>

                       <button className="flex items-center gap-1 hover:text-green-500 transition group">
                         <div className="p-2 group-hover:bg-green-50 rounded-full"><Share2 size={18}/></div>
                       </button>
                    </div>

                    <button 
                      onClick={() => toggleBookmark(post.id)}
                      className={`p-2 rounded-full transition ${post.isBookmarked ? 'text-blue-500 bg-blue-50' : 'hover:bg-blue-50 hover:text-blue-500'}`}
                    >
                      <Bookmark size={18} fill={post.isBookmarked ? "currentColor" : "none"}/>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* RIGHT SIDEBAR (Trending) */}
      <aside className="hidden lg:block w-80 p-4 sticky top-0 h-screen">
        <div className="bg-gray-100 rounded-full flex items-center px-4 py-2 mb-4">
          <Search className="text-gray-500" size={18} />
          <input className="bg-transparent border-none focus:ring-0 text-sm ml-2 w-full" placeholder="Search" />
        </div>

        <div className="bg-gray-50 rounded-2xl p-4">
          <h2 className="font-bold text-xl mb-4">What's happening</h2>
          <TrendingItem category="Technology · Trending" title="#NextJS15" tweets="42.5K Posts" />
          <TrendingItem category="Sports · Trending" title="Formula 1" tweets="128K Posts" />
          <TrendingItem category="Entertainment" title="New Marvel Movie" tweets="12K Posts" />
          <button className="text-blue-500 text-sm mt-4 hover:underline">Show more</button>
        </div>
      </aside>
    </div>
  );
}

// --- HELPER COMPONENTS ---
function SidebarItem({ icon, label, active = false }: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <div className={`flex items-center gap-4 p-3 rounded-full cursor-pointer transition w-fit pr-6 ${active ? "font-bold" : "hover:bg-gray-100"}`}>
      <span className="scale-110">{icon}</span>
      <span className="text-lg hidden lg:block">{label}</span>
    </div>
  );
}

function TrendingItem({ category, title, tweets }: { category: string; title: string; tweets: string }) {
  return (
    <div className="py-3 hover:bg-gray-200/50 cursor-pointer transition px-2 -mx-2 rounded-lg">
      <p className="text-xs text-gray-500">{category}</p>
      <p className="font-bold">{title}</p>
      <p className="text-xs text-gray-500">{tweets}</p>
    </div>
  );
}