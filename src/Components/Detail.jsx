import React from 'react'
import '../Styles/detail.css'
import { Typewriter } from 'react-simple-typewriter';

function Detail() {
  return (
    <div className='detail'>
      <p className='head'>
          <Typewriter
            words={['We are Trusted experts in real and legitimate online home jobs.']}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={20}
            deleteSpeed={20}
            delaySpeed={5000}
          />
      </p>
      <p className='content'>Our team develops effective job programs based on thorough research and analysis. In today’s digital world, 75% of online job offers are scams that waste people’s time and money. Our mission is to guide users toward the genuine 25% that truly deliver results. We provide up-to-date, verified job listings to help individuals avoid online fraud. Thousands of online workers have found real income sources through our assistance. We carefully sort and recommend only companies that actually pay. Whether part-time or full-time, you can earn from anywhere in your spare time. Our goal is to save your time, protect your effort, and support a better financial future.</p>
      <div className='btns'>
        <button className='btn1'>Get Started</button>
        <button className='btn2'>View Plans</button>
      </div>
    </div>
  )
}

export default Detail