'use client'

import { useState } from 'react'
import { Search, Filter, Check, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { products, categories } from '@/lib/products'

const ProductsSection = () => {
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProducts = products.filter(product => {
    const matchesCategory = activeCategory === 'all' || 
      product.category.toLowerCase().includes(activeCategory.toLowerCase())
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesCategory && matchesSearch
  })

  return (
    <section id="products" className="bg-neutral-50">
      <div className="container">
        <div className="section-title">
          <span className="badge bg-primary-100 text-primary-700 mb-4">Product Catalog</span>
          <h2>Premium Cellulose Sponge Collection</h2>
          <p>Explore our comprehensive range of high-quality sponge products for every application. All manufactured in our European factories.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-neutral-200 bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0">
            <Filter className="w-5 h-5 text-neutral-500 flex-shrink-0" />
            <button
              onClick={() => setActiveCategory('all')}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              All Products
            </button>
            {categories.slice(0, 4).map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.name)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                  activeCategory === category.name
                    ? 'bg-primary-600 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <div key={product.id} className="card group">
              <div className="relative h-48 bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center overflow-hidden">
                <span className="text-6xl group-hover:scale-110 transition-transform duration-300">🧽</span>
                <div className="absolute top-4 left-4">
                  <span className="badge bg-white text-primary-600 shadow-sm">
                    {product.factory === 'beauvais' ? '🇫🇷 France' : '🇪🇸 Spain'}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="badge bg-green-100 text-green-700">
                    MOQ: {product.moq}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <div className="text-sm text-primary-600 font-medium mb-2">{product.category}</div>
                <h3 className="text-xl font-bold mb-3">{product.name}</h3>
                <p className="text-neutral-600 mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {product.features.slice(0, 3).map((feature, i) => (
                    <span key={i} className="flex items-center gap-1 text-xs text-neutral-500 bg-neutral-100 px-2 py-1 rounded-full">
                      <Check className="w-3 h-3" />
                      {feature.split(' ').slice(0, 2).join(' ')}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <Link href="#contact" className="btn-primary flex-1 text-center justify-center text-sm py-2">
                    Request Quote
                  </Link>
                  <Link href="#contact" className="btn-outline text-sm px-3">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="#contact" className="btn-outline inline-flex">
            View Full Catalog (40+ Products)
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductsSection
