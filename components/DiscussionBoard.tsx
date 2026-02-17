import { MessageSquare, Users, TrendingUp, Hash } from 'lucide-react';

const categories = [
  { id: 'marvel-dc', name: 'Marvel / DC', icon: '🦸', threads: 1420 },
  { id: 'indian-cinema', name: 'Indian Cinema', icon: '🎬', threads: 890 },
  { id: 'anime', name: 'Anime & Manga', icon: '🎌', threads: 2300 },
];

const threads = [
  {
    id: 1,
    title: "Is James Gunn's Superman reboot going to work?",
    author: "ComicFan99",
    replies: 45,
    views: "1.2k",
    tag: "DC",
    color: "bg-blue-500"
  },
  {
    id: 2,
    title: "Jujutsu Kaisen Season 3: Shibuya Incident Discussion",
    author: "AnimeKing",
    replies: 342,
    views: "15k",
    tag: "Anime",
    color: "bg-purple-500"
  },
  {
    id: 3,
    title: "Salaar vs Dunki: Box Office predictions",
    author: "DesiMovieBuff",
    replies: 89,
    views: "5.6k",
    tag: "Indian Cinema",
    color: "bg-orange-500"
  },
];

export default function DiscussionBoard() {
  return (
    <section id="community" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Community Discussion Board</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Join the conversation with thousands of other fans. Share your theories, reviews, and hot takes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Categories Sidebar */}
          <div className="bg-card rounded-xl p-6 border border-white/5 h-fit">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Hash className="w-5 h-5 text-primary" />
              Categories
            </h3>
            <ul className="space-y-4">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <a href={`#${cat.id}`} className="flex items-center justify-between group p-3 rounded-lg hover:bg-white/5 transition-colors">
                    <span className="flex items-center gap-3 font-medium">
                      <span className="text-2xl">{cat.icon}</span>
                      {cat.name}
                    </span>
                    <span className="text-xs text-gray-500 bg-black/20 px-2 py-1 rounded-full group-hover:text-primary transition-colors">
                      {cat.threads}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Main Thread List */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Trending Threads
              </h3>
              <button className="text-sm bg-primary text-white px-4 py-2 rounded-lg font-medium hover:bg-red-600 transition-colors">
                New Thread
              </button>
            </div>

            <div className="space-y-4">
              {threads.map((thread) => (
                <div key={thread.id} className="bg-card p-5 rounded-xl border border-white/5 hover:border-primary/30 hover:bg-white/[0.02] transition-all cursor-pointer group">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-wider text-white px-2 py-0.5 rounded-full ${thread.color}`}>
                          {thread.tag}
                        </span>
                        <span className="text-xs text-gray-500">Posted by {thread.author}</span>
                      </div>
                      <h4 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                        {thread.title}
                      </h4>
                    </div>
                    <div className="flex items-center gap-4 text-gray-500 text-sm">
                      <div className="flex items-center gap-1">
                        <MessageSquare className="w-4 h-4" />
                        {thread.replies}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {thread.views}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
