import React from 'react'
import zalcha from "../assets/zalcha.png"
import uchburchak from "../assets/uchburchak.png"
import moshina from "../assets/moshina.png"
import bolla from "../assets/bolla.png"
import iconca from "../assets/iconca.png"
import qalesan from "../assets/qalesan.png"
import robot from "../assets/robot.png"
import okacha from "../assets/okacha.png"


const Brand = () => {
  return (
    // overflow-x-hidden qo'shildi, bu sahifani gorizontal skroll bo'lysisidan mutloq himoya qiladi
    <div className="w-full bg-white overflow-x-hidden">
      

      <div 
        className="w-full md:h-[600px] py-20 md:py-0 bg-cover bg-center flex items-center justify-center text-center px-4"
        style={{ backgroundImage: `url(${zalcha})` }}
      >
        <div className="flex flex-col items-center gap-6 max-w-3xl">
          {/* Uchburchak/Play Icon uchun aylana */}
          <div className="w-16 h-16 md:w-20 md:h-20 bg-[#01AEE7] rounded-full flex items-center justify-center shadow-lg animate-pulse">
            <img className="w-5 h-5 md:w-6 md:h-6 object-contain ml-1" src={uchburchak} alt="Play" />
          </div>
          
          <h1 className="text-white text-3xl md:text-5xl font-black tracking-wide leading-tight drop-shadow-md uppercase">
            TRUE FITNESS - ПРЕМИУМ <br className="hidden md:inline" /> ТРЕНАЖЕРЫ ИЗ США
          </h1>
        </div>
      </div>

      {/* 2. Ko'k rangli chiziq (Katta matn bilan) */}
      <div className="bg-[#00aeef] py-12 px-4 text-white text-center border-b border-sky-400">
        <h2 className="text-2xl md:text-4xl font-extrabold leading-tight max-w-4xl mx-auto tracking-wide">
          TRUE - ведущий мировой производитель премиального фитнес оборудования
        </h2>
      </div>

      {/* 3. True Fitness va Yugurish yo'lakchasi qismi */}
      {/* overflow-hidden shu sectionning o'ziga ham berildi, kvadrat chiqib ketmasligi uchun */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative overflow-hidden">
        <div className="flex flex-col items-start text-left z-10">
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-gray-900 leading-none">
            TRUE <br />
            <span className="text-[#00aeef]">FITNESS</span>
          </h2>
          <div className="w-16 h-1 bg-yellow-400 my-6"></div>
          <p className="text-lg md:text-xl font-bold uppercase text-gray-900 max-w-md leading-snug mb-8">
            СОВРЕМЕННОЕ И НАДЕЖНОЕ ОБОРУДОВАНИЕ ДЛЯ ФИТНЕС-КЛУБОВ
          </p>
          <button className="flex items-center space-x-3 text-[#00aeef] font-black tracking-wider uppercase text-sm hover:text-sky-600 transition group">
            <span>КАРДИО ТРЕНАЖЕРЫ</span>
            <span className="text-xl transform group-hover:translate-x-2 transition duration-300">➔</span>
          </button>
        </div>

        <div className="relative flex flex-col items-center w-full">
          {/* Trenajor rasmi */}
          <div className="relative z-10 w-full max-w-md bg-gray-50 rounded-2xl p-6 shadow-sm">
            <img 
              src={moshina} 
              alt="True Fitness Treadmill" 
              className="w-full h-auto object-contain"
            />
          </div>
          
          {/* Orqa fondagi dekorativ kvadrat */}
          <div className="absolute -right-10 top-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-[#00aeef] transform rotate-45 z-0 opacity-10 rounded-3xl pointer-events-none"></div>
          
          {/* Slayder nuqtalari */}
          <div className="flex space-x-2 mt-6 z-10">
            <span className="w-3 h-3 rounded-full bg-yellow-400 cursor-pointer"></span>
            <span className="w-3 h-3 rounded-full bg-gray-300 cursor-pointer"></span>
            <span className="w-3 h-3 rounded-full bg-gray-300 cursor-pointer"></span>
            <span className="w-3 h-3 rounded-full bg-gray-300 cursor-pointer"></span>
          </div>
        </div>
      </section>

      {/* 4. To'rtburchak Grid Bloklar */}
      <section className="max-w-7xl mx-auto px-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1-Blok */}
        <div className="relative bg-gray-800 min-h-[280px] flex flex-col justify-end p-8 text-white overflow-hidden group rounded-lg">
          <img 
            src="https://via.placeholder.com/600x400?text=Runners" 
            alt="People running" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition duration-500 will-change-transform"
          />
          <div className="relative z-10 max-w-md">
            <h3 className="text-xl font-black uppercase mb-2 tracking-wide">ЛУЧШИЕ ХАРАКТЕРИСТИКИ</h3>
            <div className="w-12 h-0.5 bg-yellow-400 mb-3"></div>
            <p className="text-sm text-gray-200 leading-relaxed">
              Наши тренажеры спроектированы так, чтобы обеспечивать maximalную эффективность тренировок, безопасность и долговечность.
            </p>
          </div>
        </div>

        {/* 2-Blok */}
        <div className="bg-[#00aeef] text-white p-8 flex flex-col justify-center rounded-lg min-h-[280px]">
          <h3 className="text-xl font-black uppercase mb-3 tracking-wide">НИЗКАЯ СТОИМОСТЬ ВЛАДЕНИЯ</h3>
          <p className="text-sm leading-relaxed opacity-90">
            Надежность оборудования обеспечивает низкие затраты на сервисное обслуживание. Тем самым стоимость затрат на эксплуатацию TRUE тренажеров окупается быстрее.
          </p>
        </div>

        {/* 3-Blok */}
        <div className="bg-[#00aeef] text-white p-8 flex flex-col justify-center rounded-lg min-h-[280px] md:order-3">
          <h3 className="text-xl font-black uppercase mb-3 tracking-wide">ВЫСОКОЕ КАЧЕСТВО И НАДЕЖНОСТЬ</h3>
          <p className="text-sm leading-relaxed opacity-90">
            Высокое качество тренажеров - это визитная карточка бренда TRUE, именно поэтому заводы дают до 7 лет гарантии на узлы и компоненты.
          </p>
        </div>

        {/* 4-Blok */}
        <div className="relative bg-gray-800 min-h-[280px] flex flex-col justify-end p-8 text-white overflow-hidden group rounded-lg md:order-4">
          <img 
            src="https://via.placeholder.com/600x400?text=Gym+Service" 
            alt="Gym service" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition duration-500 will-change-transform"
          />
          <div className="relative z-10 max-w-md">
            <h3 className="text-xl font-black uppercase mb-2 tracking-wide">КАЧЕСТВЕННЫЙ И ОПЕРАТИВНЫЙ СЕРВИС</h3>
            <div className="w-12 h-0.5 bg-yellow-400 mb-3"></div>
            <p className="text-sm text-gray-200 leading-relaxed">
              Официальный представитель бренда TRUE обеспечивает поставку оригинальных запчастей и высококлассное обслуживание тренажеров по всему Узбекистану.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Xizmatlar ko'rsatish va Bolalar Rasmi Grid */}
      <section className="w-full bg-[#f4f4f4] py-12 md:py-20 mt-12">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Chap tomon: Xizmatlar ro'yxati (7 ustun) */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-black text-cyan-500 mb-12 uppercase tracking-wide leading-tight">
              Мы предлагаем <br /> полный комплекс услуг
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-10">
              {/* 1-Xizmat */}
              <div className="flex flex-col gap-3">
                <img src={iconca} alt="Консалтинг" className="w-10 h-10 object-contain" />
                <h3 className="text-black text-lg font-bold uppercase tracking-wide">КОНСАЛТИНГ</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Помогаем в разработке концепции клуба, зонировании, оснащении и расчете финансовых показателей.
                </p>
              </div>

              {/* 2-Xizmat */}
              <div className="flex flex-col gap-3">
                <img src={qalesan} alt="Монтаж" className="w-10 h-10 object-contain" />
                <h3 className="text-black text-lg font-bold uppercase tracking-wide">МОНТАЖ И СЕРВИС</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Полный цикл пуско-наладочных работ, а также сервисного обслуживания тренажеров.
                </p>
              </div>

              {/* 3-Xizmat */}
              <div className="flex flex-col gap-3">
                <img src={robot} alt="Подбор" className="w-10 h-10 object-contain" />
                <h3 className="text-black text-lg font-bold uppercase tracking-wide">ПОДБОР ОБОРУДОВАНИЯ</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Помогаем подобрать оборудование, сделать расстановку на плане и показать 3D визуализацию.
                </p>
              </div>

              {/* 4-Xizmat */}
              <div className="flex flex-col gap-3">
                <img src={okacha} alt="Show-room" className="w-10 h-10 object-contain" />
                <h3 className="text-black text-lg font-bold uppercase tracking-wide">ФИРМЕННЫЙ SHOW-ROOM</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Пройдите тест-драйв оборудования перед приобретением.
                </p>
              </div>

              {/* 5-Xizmat */}
              <div className="flex flex-col gap-3">
                <img src={iconca} alt="Запчасти" className="w-10 h-10 object-contain" />
                <h3 className="text-black text-lg font-bold uppercase tracking-wide">ПОСТАВКА ЗАПЧАСТЕЙ</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Поставка как гарантийных, так и постгарантийных запчастей.
                </p>
              </div>

              {/* 6-Xizmat */}
              <div className="flex flex-col gap-3">
                <img src={iconca} alt="Доставка" className="w-10 h-10 object-contain" />
                <h3 className="text-black text-lg font-bold uppercase tracking-wide">Доставка</h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  Мы доставляем оборудование по всему Узбекистану.
                </p>
              </div>
            </div>
          </div>

          {/* Ong tomon: Rasm (5 ustun) */}
          <div className="lg:col-span-5 w-full h-full min-h-[350px] lg:h-[550px] rounded-xl overflow-hidden shadow-md">
            <img 
              src={bolla} 
              alt="Features" 
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* 6. Forma va Orqa fon Rasmi (Lead Section) */}
      <section 
        className="relative w-full bg-gray-900 py-20 flex items-center justify-center px-6 bg-cover bg-center"
        style={{ backgroundImage: `url(${formbg})` }} // Placeholder o'rniga dinamik ravishda formbg qo'yildi
      >
        <div className="absolute inset-0 bg-black/60 z-0"></div>

        <div className="bg-white text-gray-900 p-8 md:p-10 shadow-2xl max-w-md w-full text-center relative z-10 rounded-lg">
          <h3 className="text-base md:text-lg font-black uppercase tracking-wider mb-3 text-gray-900 leading-snug">
            ПОЛУЧИТЕ ЭКСКЛЮЗИВНОЕ ПРЕДЛОЖЕНИЕ НА ТРЕНАЖЕРЫ TRUE FITNESS
          </h3>
          <p className="text-xs text-gray-500 mb-8">
            Оставьте ваши контактные данные и наш менеджер свяжется с вами.
          </p>

          <form className="space-y-5 text-left" onSubmit={(e) => e.preventDefault()}>
            <div>
              <input 
                type="text" 
                placeholder="ИМЯ" 
                className="w-full border-b border-gray-300 py-3 text-xs uppercase font-bold focus:outline-none focus:border-[#00aeef] bg-gray-50 px-3 rounded-t transition"
              />
            </div>
            <div>
              <input 
                type="email" 
                placeholder="EMAIL" 
                className="w-full border-b border-gray-300 py-3 text-xs uppercase font-bold focus:outline-none focus:border-[#00aeef] bg-gray-50 px-3 rounded-t transition"
              />
            </div>
            <div className="flex items-center border-b border-gray-300 bg-gray-50 px-3 rounded-t focus-within:border-[#00aeef] transition">
              <span className="text-xs font-bold mr-2 text-gray-600">+998</span>
              <input 
                type="tel" 
                placeholder="(90) 000-00-00" 
                className="w-full py-3 text-xs font-bold focus:outline-none bg-transparent"
              />
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#00aeef] text-white py-4 text-xs font-black tracking-widest uppercase hover:bg-sky-500 shadow-md active:scale-[0.99] transition duration-300 mt-6 rounded"
            >
              ОТПРАВИТЬ
            </button>
          </form>

          <p className="text-[10px] text-gray-400 mt-5 leading-relaxed">
            Нажимая на кнопку вы даете согласие на обработку персональных данных и соглашаетесь с политикой конфиденциальности.
          </p>
        </div>
      </section>

    </div>
  )
}

export default Brand