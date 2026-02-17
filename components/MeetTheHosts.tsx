import { Instagram, Twitter } from 'lucide-react';

const hosts = [
  {
    name: "Amish (DesiNerd)",
    role: "Comic Book Expert",
    bio: "The walking encyclopedia of comic book lore. Amish brings deep cuts and theories that will blow your mind.",
    image: "bg-red-500", // Placeholder for actual image
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  },
  {
    name: "Vish",
    role: "Cinema Connoisseur",
    bio: "From Bollywood to Hollywood, Vish dissects the art of filmmaking with a critical eye and passionate heart.",
    image: "bg-blue-500",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  },
  {
    name: "Aman",
    role: "Anime Aficionado",
    bio: "Your guide to the world of anime and manga. Aman breaks down complex arcs and character developments.",
    image: "bg-yellow-500",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  },
];

export default function MeetTheHosts() {
  return (
    <section id="hosts" className="py-20 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Meet the Hosts</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            The voices behind the mic. Get to know the team bringing you the scoop.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {hosts.map((host) => (
            <div key={host.name} className="group relative bg-card rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all text-center p-8 hover:transform hover:-translate-y-2">
              <div className={`w-32 h-32 mx-auto rounded-full mb-6 ${host.image} ring-4 ring-offset-4 ring-offset-card ring-primary/20 group-hover:ring-primary transition-all`}>
                {/* Image placeholder */}
              </div>

              <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">
                {host.name}
              </h3>
              <p className="text-sm font-medium text-primary mb-4 uppercase tracking-wider">
                {host.role}
              </p>

              <p className="text-gray-400 mb-6 leading-relaxed">
                {host.bio}
              </p>

              <div className="flex justify-center gap-4">
                <a href={host.twitter} className="text-gray-500 hover:text-white transition-colors">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href={host.instagram} className="text-gray-500 hover:text-pink-500 transition-colors">
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
