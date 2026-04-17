import Head from 'next/head'
import { useMemo } from 'react'

export default function Home(){
const services=['YouTube Video Editing','Reels Video Editing','Graphic Designing','Logo Design','Banner Design','Thumbnail Design','Meta Ad Creatives','Content Creation','E-commerce Product Photo Shoots']
const works=['Video Edits','Thumbnails','Logos','Banners','Ad Creatives','Product Photography']
const year=new Date().getFullYear()
const wa='https://wa.me/910000000000'
const title='Sri Studio | Freelance Video Editor & Graphic Designer in Chennai'
const desc='Sri Studio helps brands grow with premium video editing, reels, thumbnails, logos, ad creatives and e-commerce product shoots.'
return (<>
<Head>
<title>{title}</title>
<meta name='description' content={desc}/>
<meta name='viewport' content='width=device-width, initial-scale=1'/>
<meta name='keywords' content='video editor Chennai, graphic designer Chennai, reels editor, thumbnail designer, logo designer'/>
<link rel='canonical' href='https://sristudio.com'/>
</Head>
<div className='min-h-screen bg-white text-zinc-900'>
<header className='sticky top-0 z-50 backdrop-blur bg-white/80 border-b'>
<div className='max-w-7xl mx-auto px-6 py-4 flex justify-between items-center'>
<div className='font-black tracking-[0.25em] uppercase'>Sri Studio</div>
<nav className='hidden md:flex gap-6 text-sm'>
<a href='#about'>About</a><a href='#services'>Services</a><a href='#work'>Work</a><a href='#contact'>Contact</a>
</nav>
<a href={wa} className='px-4 py-2 rounded-xl bg-black text-white'>WhatsApp</a>
</div></header>
<section className='max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-10 items-center'>
<div>
<p className='text-sm uppercase tracking-[0.3em]'>Creative Freelancer • Chennai</p>
<h1 className='text-5xl md:text-7xl font-black leading-tight mt-4'>Premium Content That Makes Brands Look Expensive.</h1>
<p className='mt-5 text-lg text-zinc-600'>Video editing, design systems, thumbnails, ad creatives and e-commerce visuals that attract clicks and sales.</p>
<div className='mt-8 flex gap-4'>
<a href='#contact' className='px-6 py-3 rounded-2xl bg-black text-white'>Hire Me</a>
<a href='#work' className='px-6 py-3 rounded-2xl border'>View Work</a>
</div></div>
<div className='h-96 rounded-3xl bg-gradient-to-br from-zinc-100 to-zinc-200 shadow-2xl flex items-center justify-center text-xl font-semibold'>Portfolio Showcase</div>
</section>
<section id='services' className='max-w-7xl mx-auto px-6 py-16'>
<h2 className='text-3xl font-bold mb-8'>Services</h2>
<div className='grid md:grid-cols-3 gap-5'>{services.map(s=><div key={s} className='p-6 rounded-3xl border shadow-sm hover:shadow-xl transition'><h3 className='font-semibold'>{s}</h3><p className='text-sm mt-2 text-zinc-600'>Built for growth, clicks and conversions.</p></div>)}</div>
</section>
<section id='work' className='max-w-7xl mx-auto px-6 py-16'>
<h2 className='text-3xl font-bold mb-8'>Selected Work</h2>
<div className='grid md:grid-cols-3 gap-5'>{works.map(w=><div key={w} className='h-56 rounded-3xl border p-5 flex items-end hover:-translate-y-1 transition'>{w}</div>)}</div>
</section>
<section id='contact' className='max-w-7xl mx-auto px-6 py-16'>
<h2 className='text-3xl font-bold mb-8'>Start Your Project</h2>
<div className='grid md:grid-cols-2 gap-8'>
<div><p>Email: hello@sristudio.com</p><p>Phone: +91 XXXXX XXXXX</p><p>Location: Chennai, India</p></div>
<form action='https://formsubmit.co/your@email.com' method='POST' className='grid gap-3'>
<input className='border p-3 rounded-xl' placeholder='Name'/>
<input className='border p-3 rounded-xl' placeholder='Email'/>
<textarea className='border p-3 rounded-xl h-32' placeholder='Tell me about your project'></textarea>
<button className='px-6 py-3 rounded-xl bg-black text-white'>Send Inquiry</button>
</form></div>
</section>
<footer className='border-t py-8 px-6 text-sm text-center'>© {year} Sri Studio • sristudio.com</footer>
</div>
</>) }
