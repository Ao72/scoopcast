import Link from 'next/link';
import { Mic2, Twitter, Instagram, Youtube, Facebook } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 text-primary font-bold text-xl mb-6">
              <Mic2 className="h-6 w-6" />
              <span>ScoopCast</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Your ultimate destination for pop culture discussions, movie reviews, and fan theories. Join the community today.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="#episodes" className="hover:text-primary transition-colors">Latest Episodes</Link></li>
              <li><Link href="#community" className="hover:text-primary transition-colors">Community Board</Link></li>
              <li><Link href="#hosts" className="hover:text-primary transition-colors">Meet the Hosts</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Merchandise</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-bold mb-6">Topics</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-primary transition-colors">Marvel / DC</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Anime & Manga</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Indian Cinema</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">TV Shows</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6">Legal</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} ScoopCast. All rights reserved.</p>
          <p>Designed for Pop Culture Fans.</p>
        </div>
      </div>
    </footer>
  );
}
