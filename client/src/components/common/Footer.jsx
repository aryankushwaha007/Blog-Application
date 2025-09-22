const Footer = () => (
  <footer className="mt-16 bg-white">
    <div className="max-w-[1200px] mx-auto px-4 py-10">
      <div className="grid sm:grid-cols-3 gap-8 text-sm">
        <div>
          <div className="flex items-center gap-2 font-extrabold text-gray-900"><span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-gray-900 text-white text-sm">B</span> BLOG APP</div>
          <p className="mt-3 text-gray-600">A modern blog platform to write, share, and discover thoughtful content.</p>
        </div>
        <div>
          <div className="font-semibold text-gray-900">Pages</div>
          <ul className="mt-3 space-y-2 text-gray-600">
            <li><a href="/" className="hover:text-gray-900">Home</a></li>
            <li><a href="/blogs" className="hover:text-gray-900">Articles</a></li>
            <li><a href="/blogs/create" className="hover:text-gray-900">Write</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-gray-900">Stay in touch</div>
          <form className="mt-3 flex gap-2">
            <input className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-gray-900/10 focus:border-gray-500" placeholder="you@example.com" />
            <button className="px-4 py-2 rounded-md bg-gray-900 text-white hover:bg-gray-800">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-200 pt-4 text-xs text-gray-500">© {new Date().getFullYear()} BlogApp. All rights reserved.</div>
    </div>
  </footer>
);

export default Footer;


