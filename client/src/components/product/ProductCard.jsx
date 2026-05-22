import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'

const normalizeMode = (mode) => {
  if (!mode) return ''
  const key = String(mode).toLowerCase().replace(/colour/g, 'color').trim()
  if (key.includes('ir') && key.includes('night')) return 'IR Night Vision'
  if (key.includes('audio')) return 'Full Color + Audio'
  if (key.includes('color')) return 'Full Color'
  return mode
}

const resolveCategoryName = (category) => category?.name || category?.title || category

const ProductCard = ({ product, isCompared, onCompare }) => {
  const name = product.name || product.title || 'Product'
  const productId = product.id || product._id

  return (
    <article className="overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/80 shadow-glow transition hover:-translate-y-1 hover:border-accent/30">
      <div className="relative overflow-hidden bg-[#06101f]">
        <img
          src={product.image}
          alt={name}
          className="h-72 w-full object-cover transition duration-500 hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-3 bg-gradient-to-t from-[#020617]/95 to-transparent px-5 py-4">
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-accent">
            {resolveCategoryName(product.category)}
          </span>
          {product.megapixel && (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">
              {product.megapixel}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-5 bg-[#020617] p-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm uppercase tracking-[0.3em] text-accent">
              {resolveCategoryName(product.category)}
            </span>
            {product.cameraMode && (
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.25em] text-slate-300">
                {normalizeMode(product.cameraMode)}
              </span>
            )}
          </div>
          <h3 className="text-2xl font-semibold text-white">{name}</h3>
          <p className="text-sm leading-6 text-slate-400">{product.description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {product.productType && (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
              {product.productType}
            </span>
          )}
          {product.subCategory && (
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-300">
              {product.subCategory}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            to={`/products/${productId}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            View details
            <FiChevronRight className="h-4 w-4" />
          </Link>
          {onCompare && (
            <button
              type="button"
              className={`rounded-full border px-5 py-3 text-sm font-semibold transition ${isCompared ? 'border-accent bg-accent/10 text-white' : 'border-white/10 text-slate-300 hover:border-accent'}`}
              onClick={() => onCompare(product)}
            >
              {isCompared ? 'Remove Compare' : 'Compare'}
            </button>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
