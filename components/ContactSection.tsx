'use client'

import { useState } from 'react'
import { Send, Mail, Phone, MapPin, Clock, CheckCircle } from 'lucide-react'

const ContactSection = () => {
  const [formData, setFormData] = useState({
    company: '',
    contact: '',
    email: '',
    phone: '',
    country: '',
    productInterest: '',
    quantity: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="contact" className="bg-neutral-50">
      <div className="container">
        <div className="section-title">
          <span className="badge bg-primary-100 text-primary-700 mb-4">Get In Touch</span>
          <h2>Request Your B2B Quote</h2>
          <p>Ready to partner with Europe's leading cellulose sponge manufacturer? Fill out the form below and our team will respond within 48 hours with a customized quote.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="card">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-2xl font-bold mb-2">Quote Request Received!</h3>
                  <p className="text-neutral-600 max-w-md mx-auto">
                    Thank you for your interest in Spontex. Our B2B team will review your request 
                    and contact you within 48 hours with a customized quote.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Company Name *</label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Your company name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Contact Person *</label>
                      <input
                        type="text"
                        name="contact"
                        value={formData.contact}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="Full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="business@company.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        placeholder="+1 234 567 890"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Country *</label>
                      <select
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      >
                        <option value="">Select country</option>
                        <option value="US">United States</option>
                        <option value="UK">United Kingdom</option>
                        <option value="DE">Germany</option>
                        <option value="FR">France</option>
                        <option value="ES">Spain</option>
                        <option value="IT">Italy</option>
                        <option value="JP">Japan</option>
                        <option value="CN">China</option>
                        <option value="AU">Australia</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Estimated Annual Quantity</label>
                      <select
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      >
                        <option value="">Select range</option>
                        <option value="5k-10k">5,000 - 10,000 units</option>
                        <option value="10k-50k">10,000 - 50,000 units</option>
                        <option value="50k-100k">50,000 - 100,000 units</option>
                        <option value="100k+">100,000+ units</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Product Interest</label>
                    <select
                      name="productInterest"
                      value={formData.productInterest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                    >
                      <option value="">Select product category</option>
                      <option value="household">Household Sponges</option>
                      <option value="kitchen">Kitchen Cleaning</option>
                      <option value="industrial">Industrial Grade</option>
                      <option value="personal">Personal Care</option>
                      <option value="eco">Eco-Friendly Line</option>
                      <option value="private-label">Private Label / Custom</option>
                      <option value="multiple">Multiple Categories</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Additional Information</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-neutral-200 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all resize-none"
                      placeholder="Tell us about your specific requirements, customizations needed, or any questions..."
                    />
                  </div>

                  <button type="submit" className="btn-primary w-full justify-center text-lg py-4">
                    <Send className="w-5 h-5" />
                    Send Quote Request
                  </button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="card bg-primary-600 text-white">
              <h3 className="text-xl font-bold mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Mail className="w-5 h-5 text-accent-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Email</div>
                    <div className="text-white/80">b2b@spontex.eu</div>
                    <div className="text-white/80">sales@spontex.eu</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-5 h-5 text-accent-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Phone</div>
                    <div className="text-white/80">+33 3 44 00 00 00 (France)</div>
                    <div className="text-white/80">+34 93 000 00 00 (Spain)</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <MapPin className="w-5 h-5 text-accent-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Headquarters</div>
                    <div className="text-white/80">1 Rue de la Paix</div>
                    <div className="text-white/80">60000 Beauvais, France</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="w-5 h-5 text-accent-300 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="font-semibold">Business Hours</div>
                    <div className="text-white/80">Mon - Fri: 8:00 - 18:00 CET</div>
                    <div className="text-white/80">Closed: Weekends & EU Holidays</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card">
              <h4 className="font-bold mb-4">Why Partner With Us?</h4>
              <ul className="space-y-3">
                {[
                  'Competitive B2B wholesale pricing',
                  'Private labeling & custom packaging',
                  'Custom product formulation',
                  'Reliable EU manufacturing standards',
                  'Global shipping & logistics support',
                  'Dedicated account management'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-neutral-600">
                    <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
