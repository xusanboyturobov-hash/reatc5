import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="w-full bg-[#00aeef] text-white py-16 px-6 border-t border-sky-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 text-xs">
        
        {/* 1-Kolonka: Katalog */}
        <div className="flex flex-col gap-3">
          <h5 className="font-black uppercase tracking-widest text-sm mb-2 text-white">КАТАЛОГ ТОВАРОВ</h5>
          <Link to="/products/cardio" className="hover:text-yellow-300 transition duration-200">КАРДИО ТРЕНАЖЕРЫ</Link>
          <Link to="/products/silovie" className="hover:text-yellow-300 transition duration-200">СИЛОВЫЕ ТРЕНАЖЕРЫ</Link>
          <Link to="/products/accessories" className="hover:text-yellow-300 transition duration-200">АКСЕССУАРЫ</Link>
          <Link to="/showroom" className="hover:text-yellow-300 transition duration-200">ШОУ-РУМ</Link>
          <Link to="/solutions" className="hover:text-yellow-300 transition duration-200">ГОТОВЫЕ РЕШЕНИЯ</Link>
          <Link to="/about" className="hover:text-yellow-300 transition duration-200">О БРЕНДЕ TRUE FITNESS</Link>
        </div>

        {/* 2-Kolonka: Informatsiya */}
        <div className="flex flex-col gap-3">
          <h5 className="font-black uppercase tracking-widest text-sm mb-2 text-white">ИНФОРМАЦИЯ</h5>
          <Link to="/service" className="hover:text-yellow-300 transition duration-200">О СЕРВИСЕ</Link>
          <Link to="/warranty" className="hover:text-yellow-300 transition duration-200">ГАРАНТИЯ И СЕРВИС</Link>
          <Link to="/delivery" className="hover:text-yellow-300 transition duration-200">ОПЛАТА И ДОСТАВКА</Link>
          <Link to="/partners" className="hover:text-yellow-300 transition duration-200">ПАРТНЕРАМ</Link>
          <Link to="/news" className="hover:text-yellow-300 transition duration-200">НОВОСТИ</Link>
        </div>

        {/* 3-Kolonka: Kontaktlar */}
        <div className="flex flex-col gap-3">
          <h5 className="font-black uppercase tracking-widest text-sm mb-2 text-white">КОНТАКТЫ</h5>
          <Link to="/privacy" className="hover:text-yellow-300 transition duration-200 font-bold">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</Link>
          <Link to="/contact" className="hover:text-yellow-300 transition duration-200 font-bold">КОНТАКТЫ</Link>
        </div>

        {/* 4-Kolonka: Obuna */}
        <div className="flex flex-col gap-4">
          <h5 className="font-black uppercase tracking-widest text-sm text-white">ПОДПИСАТЬСЯ НА НОВОСТИ И АКЦИИ</h5>
          <form className="flex bg-white/10 p-1.5 rounded border border-white/20 focus-within:border-white transition" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Ваш Email" 
              className="bg-transparent text-white placeholder-white/60 text-xs px-3 py-1.5 flex-grow outline-none"
              required
            />
            <button type="submit" className="bg-white text-[#00aeef] px-4 py-1.5 font-black text-xs uppercase hover:bg-yellow-300 hover:text-gray-900 transition rounded-sm shadow-sm">
              OK
            </button>
          </form>
        </div>

      </div>

      {/* Pastki qism: Mualliflik huquqi */}
      <div className="max-w-7xl mx-auto border-t border-white/20 mt-12 pt-6 text-center text-[11px] tracking-wider opacity-70">
        &copy; {new Date().getFullYear()} TRUE FITNESS UZBEKISTAN. Все права защищены.
      </div>
    </footer>
  )
}

export default Footer