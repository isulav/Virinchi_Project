import React from 'react'
import { BsInstagram, BsTwitterX, BsFacebook } from 'react-icons/bs'

const Footer = () => {
  return (
    <footer className="bg-slate-800 text-slate-400 pt-10 pb-6 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">

          <div>
            <p className="text-xl font-medium text-blue-500 mb-3">STORE FRONT</p>
            <p className="text-sm leading-relaxed">
              Your one-stop shop for everything you need, delivered fast.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-200 uppercase tracking-widest mb-3">Shop</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sale</a></li>
              <li><a href="#" className="hover:text-white transition-colors">All Products</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-200 uppercase tracking-widest mb-3">Support</p>
            <ul className="flex flex-col gap-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Track Order</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-200 uppercase tracking-widest mb-3">Follow us</p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center hover:text-white hover:border-slate-400 transition-colors">
                <BsInstagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center hover:text-white hover:border-slate-400 transition-colors">
                <BsTwitterX size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full border border-slate-600 flex items-center justify-center hover:text-white hover:border-slate-400 transition-colors">
                <BsFacebook size={16} />
              </a>
            </div>
          </div>

        </div>

        <div className="border-t border-slate-700 pt-5 flex flex-wrap justify-between items-center gap-2 text-xs">
          <p>© 2026 Store Front. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer