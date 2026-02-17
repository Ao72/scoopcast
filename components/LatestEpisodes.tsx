import { Youtube, Calendar, Clock } from 'lucide-react';

const episodes = [
  {
    id: 1,
    title: "MCU Phase 6 Predictions & Kang Dynasty Leaks",
    date: "May 15, 2024",
    duration: "1h 12m",
    thumbnail: "bg-red-900/20",
    url: "https://youtube.com"
  },
  {
    id: 2,
    title: "Anime Awards 2024: Our Picks & Predictions",
    date: "May 08, 2024",
    duration: "58m",
    thumbnail: "bg-blue-900/20",
    url: "https://youtube.com"
  },
  {
    id: 3,
    title: "Indian Cinema's Rise: Kalki 2898 AD Teaser Review",
    date: "May 01, 2024",
    duration: "45m",
    thumbnail: "bg-yellow-900/20",
    url: "https://youtube.com"
  }
];

export default function LatestEpisodes() {
  return (
    <section id="episodes" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold tracking-tight">Latest Episodes</h2>
          <a href="#" className="text-primary hover:text-red-400 font-medium flex items-center gap-1 transition-colors">
            View all videos
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {episodes.map((episode) => (
            <div key={episode.id} className="group relative bg-card rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all hover:shadow-2xl hover:shadow-primary/10">
              <div className={`aspect-video w-full ${episode.thumbnail} flex items-center justify-center relative`}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <Youtube className="w-16 h-16 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 drop-shadow-lg" />
              </div>

              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {episode.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {episode.duration}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-4 line-clamp-2 group-hover:text-primary transition-colors">
                  {episode.title}
                </h3>

                <a href={episode.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors w-full justify-center">
                  Watch on YouTube
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
