import React from 'react';

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-blue-50/40 border-t-2 border-blue-100 mt-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        {/* Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="text-3xl font-bold">💉</div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">MediSync</h3>
                <p className="text-xs text-blue-600 font-semibold">Emergency Response</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Emergency medical response built by a global community. Saving lives, every second.
            </p>
            <div className="flex gap-3 pt-2">
              <a href="#" className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M23.953 4.57a10 10 0 002.856-3.915 10 10 0 01-2.856.973v1.942h-.064c-.33-.007-.665-.01-1-.01-.328 0-.664.004-.998.01v-1.942a10 10 0 002.856-3.915zm-2.857 3.915a10 10 0 012.857-3.915 10 10 0 01-2.857 3.915zM12 0C5.375 0 0 5.373 0 12s5.375 12 12 12 12-5.373 12-12-5.375-12-12-12zm.857 16.743H9.6V9.257h3.257v7.486z"/></svg>
              </a>
              <a href="#" className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-100 rounded-lg transition-all duration-300">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.475-2.236-1.986-2.236-1.081 0-1.722.722-2.002 1.413-.103.25-.129.599-.129.948v5.444h-3.554s.05-8.736 0-9.646h3.554v1.364c.429-.662 1.196-1.602 2.905-1.602 2.121 0 3.71 1.328 3.71 4.182v5.702zM5.337 8.855c-1.144 0-1.915-.762-1.915-1.715 0-.951.77-1.715 1.921-1.715 1.147 0 1.918.764 1.918 1.715 0 .953-.771 1.715-1.924 1.715zm1.581 11.597H3.715V9.457h3.203v10.995zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Product</h4>
              <div className="w-10 h-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mt-2"></div>
            </div>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Find Doctor</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Find Medicine</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Pricing</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Resources</h4>
              <div className="w-10 h-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mt-2"></div>
            </div>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Documentation</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Blog</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">FAQ</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Support</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Legal</h4>
              <div className="w-10 h-1 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full mt-2"></div>
            </div>
            <ul className="space-y-3">
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Terms of Service</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Cookie Policy</a></li>
              <li><a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t-2 border-blue-100 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left">
            <p className="text-sm text-gray-600 font-medium">
              © 2024 MediSync. All rights reserved. Built with ❤️ for global healthcare.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Status</a>
              <a href="#" className="text-sm text-gray-600 hover:text-blue-600 font-medium transition-colors">Accessibility</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
