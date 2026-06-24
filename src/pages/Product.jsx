import React from 'react'
import rang from '../assets/rang.png';
import odamlar from '../assets/odamlar.png';
const Product = () => {
  return (
    <div>
      <div  className='bg-[#01AEE7] w-[1550px] h-[200px]'>
<h1 className='text-white text-[30px] items-center  ml-150 font-bold mt-2 '>TRUE - СОВЕРШЕННОE <br /> ФИТНЕС-ОБОРУДОВАНИЕ</h1>

      </div>
      <div className="w-[1550px] h-[800px] bg-[url('./assets/zalgachiq.jpg')] ">
<div className='w-[900px] h-[700px] bg-white  ml-[300px] '>
<p className='text-[#01AEE7] ml-20 text-[20px]'>
  Это совершенство обеспечивается высококачественными, <br /> долговечными материалами и технологиями, которые мы используем <br /> для производстве наших машин. Но оно также создается и благодаря <br /> нашей преданности клиентам и их потребностям.
</p>
<p className='text-black text-[20px] mt-[40px] ml-20'>
Наша опытная команда предлагает комплексное обслуживание, <br /> начиная от планирования объекта до технического обслуживания и <br /> оснащения ваших залов новейшими технологиями. Являясь вашим <br /> надежным партнером, мы делаем все возможное, чтобы ваше <br /> предприятие продолжало эффективно работать годы и годы.
</p>
<p className='text-black text-[20px] mt-[40px] ml-20'>
  Вы можете рассчитывать на нас в предоставлении одних из лучших <br /> услуг в отрасли. Мы ориентированы на оптимизацию срока службы <br /> вашего фитнес-оборудования. Мы всегда ищем способы расширить <br /> сферу взаимодействия с нашими клиентами, будь то предоставление <br /> учебных материалов для ваших сотрудников и инструкторов, или <br /> разработка технологических решений, отвечающих потребностям <br /> современных пользователей.
</p>
<p className='text-[#01AEE7] ml-20 text-[20px] font-bold mt-5'>
  Свяжитесь с нами, чтобы узнать, как партнерство с TRUE может <br /> помочь вашей компании добиться успеха.
</p>
</div>
      </div>
      <div  className='bg-[#01AEE7] w-[1550px] h-[1200px]'>
<h1 className='text-white text-[30px] items-center  ml-150 font-bold mt-2 '>Наши инновации</h1>
<div className='flex gap-25 mt-10 ml-25 flex-wrap'>

<div className=''>
  <img src={rang} alt="" />
  <h1 className='text-white text-[22px] font-bold'>Тренажер Лестница TRUE Palisade</h1>
     <div className='w-[300px] h-[2px] bg-[#FFD233] mt-[20px]'></div>

</div>

<div className=''>
  <img src={rang} alt="" />
  <h1 className='text-white text-[22px] font-bold'>Функциональный тренинг с Composite <br /> Strength</h1>
     <div className='w-[300px] h-[2px] bg-[#FFD233] mt-[20px]'></div>
</div>

<div className=''>
  <img src={rang} alt="" />
  <h1 className='text-white text-[22px] font-bold'>Рамы для стрейтчинга TRUE Stretch</h1>
     <div className='w-[300px] h-[2px] bg-[#FFD233] mt-[20px]'></div>
</div>

<div className=''>
  <img src={rang} alt="" />
  <h1 className='text-white text-[22px] font-bold'>Латеральный тренажер TRUE Traverse</h1>
     <div className='w-[300px] h-[2px] bg-[#FFD233] mt-[20px]'></div>
</div>

<div className=''>
  <img src={rang} alt="" />
  <h1 className='text-white text-[22px] font-bold'>Беговая дорожка TRUE Alpine Runner</h1>
     <div className='w-[300px] h-[2px] bg-[#FFD233] mt-[20px]'></div>
</div>

<div className=''>
  <img src={rang} alt="" />
  <h1 className='text-white text-[22px] font-bold'>Эллиптический тренажер TRUE <br /> Spectrum</h1>
   <div className='w-[300px] h-[2px] bg-[#FFD233] mt-[20px]'></div>
</div>



</div>



      </div>
   <div className="w-[1550px] h-[800px] bg-[url('./assets/odamlar.png')] ">
<div className='w-[1200px] bg-[#120E0E5E] h-[600px] ml-50 mt-[10px]'>
<p className='text-[#FFF500] mt-5 ml-[550px]'>TRUE FITNESS</p>
</div>
   </div>
    </div>
  )
}

export default Product