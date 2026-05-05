'use client'

import { CheckCircle, TrendingUp, Users, Globe, Award } from 'lucide-react'

const AboutSection = () => {
  const milestones = [
    { year: '1932', title: 'Foundation', desc: 'Spontex founded in Beauvais, France' },
    { year: '1960', title: 'Expansion', desc: 'Second factory opened in Spain' },
    { year: '1995', title: 'ISO Certified', desc: 'Quality & environmental certifications' },
    { year: '2020', title: 'Global Leader', desc: 'Exporting to 50+ countries worldwide' }
  ]

  const strengths = [
    '92 years of manufacturing expertise',
    '100% European production quality',
    'Dual ISO 9001 & ISO 14001 certified',
    'Private labeling & custom solutions',
    'Sustainable & eco-friendly materials',
    'Global logistics & distribution network'
  ]

  return (
    <section id="about" className="bg-neutral-50">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="badge bg-primary-100 text-primary-700 mb-4">About Spontex</span>
            <h2 className="mb-6">A Legacy of Excellence Since 1932</h2>
            <p className="text-lg text-neutral-600 mb-6">
              For over nine decades, Spontex has been at the forefront of cellulose sponge manufacturing. 
              What began as a small workshop in Beauvais, France, has grown into Europe's leading producer 
              of premium sponge products.
            </p>
            <p className="text-neutral-600 mb-8">
              Today, we operate two state-of-the-art facilities in France and Spain, producing over 
              130 million units annually for distribution across 50+ countries. Our commitment to 
              quality, innovation, and sustainability remains unwavering.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {strengths.map((strength, index) => (
                <div key={index} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary-500 mt-0.5 flex-shrink-0" />
                  <span className="text-neutral-700">{strength}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">130M+</div>
                <div className="text-neutral-500 text-sm">Units/Year</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">50+</div>
                <div className="text-neutral-500 text-sm">Countries</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary-600">430+</div>
                <div className="text-neutral-500 text-sm">Employees</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-white rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-8 text-center">Our Journey</h3>
              
              <div className="relative">
                <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-neutral-200" />
                
                <div className="space-y-8">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="relative pl-16">
                      <div className="absolute left-4 w-5 h-5 bg-primary-600 rounded-full border-4 border-white shadow" />
                      <div className="bg-neutral-50 rounded-xl p-4">
                        <div className="text-primary-600 font-bold text-lg">{milestone.year}</div>
                        <div className="font-semibold text-neutral-800">{milestone.title}</div>
                        <div className="text-neutral-500 text-sm">{milestone.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center text-white shadow-xl">
              <Award className="w-10 h-10" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
