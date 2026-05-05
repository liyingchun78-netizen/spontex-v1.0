'use client'

import { Shield, CheckCircle } from 'lucide-react'
import { certifications } from '@/lib/products'

const CertificationsSection = () => {
  return (
    <section id="certifications">
      <div className="container">
        <div className="section-title">
          <span className="badge bg-primary-100 text-primary-700 mb-4">Quality Assurance</span>
          <h2>International Certifications</h2>
          <p>Our commitment to excellence is validated by globally recognized certifications for quality, safety, and environmental responsibility.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div key={index} className="card text-center group">
              <div className="w-16 h-16 bg-gradient-to-br from-primary-100 to-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-lg font-bold mb-2">{cert.name}</h3>
              <p className="text-neutral-600 mb-2">{cert.description}</p>
              <p className="text-sm text-neutral-500">{cert.fullName}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-primary-600 to-primary-800 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">Our Quality Commitment</h3>
              <p className="text-white/80 mb-6">
                Every Spontex product undergoes rigorous quality control at every stage of production. 
                From raw material sourcing to final packaging, we maintain the highest standards to 
                ensure consistent quality for our B2B partners worldwide.
              </p>
              <div className="space-y-3">
                {[
                  '100% incoming raw material inspection',
                  'In-process quality monitoring at 15+ checkpoints',
                  'Final batch testing before shipment',
                  'Full traceability from forest to finished product'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-accent-300 flex-shrink-0" />
                    <span className="text-white/90">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold mb-1">0.2%</div>
                <div className="text-white/70 text-sm">Defect Rate</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold mb-1">99.8%</div>
                <div className="text-white/70 text-sm">On-Time Delivery</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold mb-1">100%</div>
                <div className="text-white/70 text-sm">Traceability</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                <div className="text-3xl font-bold mb-1">48h</div>
                <div className="text-white/70 text-sm">Quote Response</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CertificationsSection
