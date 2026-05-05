'use client'

import { MapPin, Calendar, Award, Users, Building2, CheckCircle } from 'lucide-react'
import { factories } from '@/lib/products'
import Link from 'next/link'

const FactoriesSection = () => {
  return (
    <section id="factories">
      <div className="container">
        <div className="section-title">
          <span className="badge bg-primary-100 text-primary-700 mb-4">Manufacturing Excellence</span>
          <h2>Our European Production Facilities</h2>
          <p>Two state-of-the-art factories in France and Spain, combining decades of craftsmanship with modern manufacturing technology.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {factories.map((factory, index) => (
            <div key={factory.id} className="card overflow-hidden">
              <div className="relative h-56 bg-gradient-to-br from-primary-600 to-primary-800 p-8">
                <div className="absolute inset-0 opacity-10">
                  <div className="w-full h-full" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                  }} />
                </div>
                
                <div className="relative z-10 h-full flex flex-col justify-end text-white">
                  <div className="flex items-center gap-3 mb-3">
                    <Building2 className="w-8 h-8" />
                    <div>
                      <h3 className="text-2xl font-bold">{factory.name}</h3>
                      <div className="flex items-center gap-2 text-white/80">
                        <MapPin className="w-4 h-4" />
                        {factory.location}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="absolute top-8 right-8">
                  <span className="text-6xl">
                    {factory.id === 'beauvais' ? '🇫🇷' : '🇪🇸'}
                  </span>
                </div>
              </div>

              <div className="p-6">
                <p className="text-neutral-600 mb-6">{factory.description}</p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {factory.statistics.map((stat, i) => (
                    <div key={i} className="bg-neutral-50 rounded-xl p-4 text-center">
                      <div className="text-xl font-bold text-primary-600">{stat.value}</div>
                      <div className="text-sm text-neutral-500">{stat.label}</div>
                    </div>
                  ))}
                </div>

                <div className="mb-6">
                  <div className="text-sm font-semibold text-neutral-700 mb-3">Specialties</div>
                  <div className="flex flex-wrap gap-2">
                    {factory.specialties.map((specialty, i) => (
                      <span key={i} className="flex items-center gap-1 text-sm text-primary-700 bg-primary-50 px-3 py-1 rounded-full">
                        <CheckCircle className="w-4 h-4" />
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex gap-2">
                    {factory.certifications.map((cert, i) => (
                      <span key={i} className="badge bg-neutral-100 text-neutral-700">
                        <Award className="w-3 h-3" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FactoriesSection
