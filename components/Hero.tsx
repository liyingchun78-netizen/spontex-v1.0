'use client'

import { ArrowRight, Shield, Award, Leaf, Globe } from 'lucide-react'
import Link from 'next/link'

const Hero = () => {
  const features = [
    { icon: Shield, title: 'ISO Certified', desc: '9001 & 14001' },
    { icon: Award, title: '92 Years', desc: 'Heritage' },
    { icon: Leaf, title: 'Sustainable', desc: 'Eco-Friendly' },
    { icon: Globe, title: 'Global', desc: 'Export Worldwide' }
  ]

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary-900/95 via-primary-800/90 to-primary-900/95" />
      
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent-500 rounded-full blur-3xl" />
      </div>

      <div className="container relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white/90 text-sm">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              B2B Wholesale & Custom Manufacturing
            </div>

            <h1 className="text-white">
              Premium Cellulose
              <span className="block text-gradient mt-2">Sponge Manufacturing</span>
            </h1>

            <p className="text-xl text-white/80 max-w-xl">
              Since 1932, Spontex has been Europe's leading manufacturer of high-quality cellulose sponges. 
              B2B wholesale, private labeling, and custom solutions for global markets.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="#products" className="btn-primary bg-white text-primary-700 hover:bg-white/90">
                Explore Products
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="#contact" className="btn-outline">
                Request Wholesale Quote
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center">
                  <feature.icon className="w-8 h-8 text-white/80 mx-auto mb-2" />
                  <div className="text-white font-semibold">{feature.title}</div>
                  <div className="text-white/60 text-sm">{feature.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20">
              <div className="aspect-square bg-gradient-to-br from-primary-400/20 to-accent-400/20 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <div className="w-48 h-48 mx-auto bg-gradient-to-br from-white/30 to-white/10 rounded-full flex items-center justify-center mb-6 backdrop-blur-sm">
                    <span className="text-7xl">🧽</span>
                  </div>
                  <h3 className="text-white text-2xl font-bold mb-2">Made in Europe</h3>
                  <p className="text-white/70">France & Spain Factories</p>
                </div>
              </div>

              <div className="absolute -top-4 -left-4 bg-white rounded-xl p-4 shadow-2xl">
                <div className="text-2xl font-bold text-primary-600">130M+</div>
                <div className="text-neutral-600 text-sm">Units/Year</div>
              </div>

              <div className="absolute -bottom-4 -right-4 bg-accent-500 rounded-xl p-4 shadow-2xl text-white">
                <div className="text-2xl font-bold">50+</div>
                <div className="text-white/80 text-sm">Countries</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
