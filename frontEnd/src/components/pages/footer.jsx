export default function Footer() {
    return (
      <footer className="py-10 bg-slate-50 sm:pt-16 lg:pt-24 border-t">
        <div className="px-4 mx-auto sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-y-16 gap-x-12">
  
            {/* Brand Section */}
            <div className="col-span-2 lg:col-span-2 lg:pr-8">
              <h2 className="text-2xl font-bold text-slate-900">Taskii</h2>
  
              <p className="text-base leading-relaxed text-slate-600 mt-6">
                Taskii helps you manage, track, and complete your daily tasks
                efficiently. Stay productive, stay organized.
              </p>
  
              <p className="text-sm text-slate-500 mt-4">
                Built with React + FastAPI.
              </p>
            </div>
  
            {/* Product */}
            <div>
              <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
                Product
              </p>
  
              <ul className="mt-6 space-y-4">
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Dashboard</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">My Tasks</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Completed</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Analytics</a></li>
              </ul>
            </div>
  
            {/* Company */}
            <div>
              <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
                Company
              </p>
  
              <ul className="mt-6 space-y-4">
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">About</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Careers</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Blog</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Contact</a></li>
              </ul>
            </div>
  
            {/* Help */}
            <div>
              <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
                Help
              </p>
  
              <ul className="mt-6 space-y-4">
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Support</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">FAQs</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Privacy Policy</a></li>
                <li><a href="#" className="text-base text-slate-800 hover:text-indigo-600">Terms</a></li>
              </ul>
            </div>
  
            {/* Newsletter */}
            <div className="col-span-2 md:col-span-1 lg:col-span-2 lg:pl-8">
              <p className="text-sm font-semibold tracking-widest text-slate-400 uppercase">
                Stay Updated
              </p>
  
              <form className="mt-6">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="block w-full p-4 text-slate-900 placeholder-slate-400 border border-slate-200 rounded-lg focus:outline-none focus:border-indigo-600"
                />
  
                <button
                  type="submit"
                  className="inline-flex items-center justify-center w-full px-6 py-3 mt-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 transition"
                >
                  Subscribe
                </button>
              </form>
            </div>
  
          </div>
  
          <hr className="mt-16 mb-8 border-slate-200" />
  
          <p className="text-sm text-center text-slate-600">
            © {new Date().getFullYear()} Taskii. All rights reserved.
          </p>
        </div>
      </footer>
    );
  }
  