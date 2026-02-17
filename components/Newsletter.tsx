import { Mail, ArrowRight } from 'lucide-react';

export default function Newsletter() {
  return (
    <section className="bg-primary/5 py-20 border-y border-white/5">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-primary/20 mb-6">
          <Mail className="w-6 h-6 text-primary" />
        </div>

        <h2 className="text-3xl font-bold tracking-tight mb-4">
          Stay in the Loop
        </h2>

        <p className="text-xl text-gray-400 mb-8 max-w-xl mx-auto">
          Get weekly updates, exclusive content, and early access to merchandise. No spam, just pure pop culture.
        </p>

        <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto relative">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 bg-background border border-white/10 rounded-full px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all placeholder:text-gray-600"
            required
          />
          <button
            type="submit"
            className="bg-primary hover:bg-red-600 text-white rounded-full px-8 py-4 font-bold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-red-900/20"
          >
            Subscribe
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="mt-4 text-xs text-gray-500">
          We respect your privacy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
