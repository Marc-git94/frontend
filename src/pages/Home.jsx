import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import products from '../data/products.js'
import { useAuth } from '../context/useAuth.js'
import { useCart } from '../context/useCart.js'
import CartButton from '../components/CartButton.jsx'
import CartDrawer from '../components/CartDrawer.jsx'
import { formatPrice } from '../utils/format.js'

const types = {
  casc: { label: 'Cascs', single: 'Casc', icon: 'bi-headset-vr' },
  joc: { label: 'Jocs', single: 'Joc', icon: 'bi-controller' },
  accessori: { label: 'Accessoris', single: 'Accessori', icon: 'bi-headphones' }
}

const features = [
  {
    icon: 'bi-truck',
    title: 'Enviament ràpid',
    text: 'Rep la teva comanda en 24-48 hores.'
  },
  {
    icon: 'bi-shield-check',
    title: 'Garantia de 2 anys',
    text: 'Tots els productes inclouen garantia.'
  },
  {
    icon: 'bi-headset',
    title: 'Suport expert',
    text: "T'ajudem a triar i a configurar el teu equip."
  },
  {
    icon: 'bi-credit-card',
    title: 'Pagament segur',
    text: 'Opcions de pagament protegides.'
  }
]

function Home() {
  const { isAuthenticated } = useAuth()
  const { items, addItem } = useCart()
  const [filter, setFilter] = useState('tots')
  const [cartOpen, setCartOpen] = useState(false)

  const openCart = useCallback(() => setCartOpen(true), [])
  const closeCart = useCallback(() => setCartOpen(false), [])

  const visibleProducts =
    filter === 'tots' ? products : products.filter((product) => product.tipus === filter)

  return (
    <div>
      <section className="hero text-white">
        <div className="container py-5">
          <div className="row align-items-center py-lg-4">
            <div className="col-lg-7">
              <span className="badge rounded-pill text-bg-primary mb-3 px-3 py-2">
                Nova col·lecció 2026
              </span>
              <h1 className="display-4 fw-bold mb-3">
                Viu la realitat virtual <span className="text-gradient">sense límits</span>
              </h1>
              <p className="lead mb-4 hero-text">
                Cascs, jocs i accessoris per endinsar-te en mons nous. Tot el que necessites
                per començar, en un sol lloc.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <a href="#productes" className="btn btn-primary btn-lg px-4">
                  Veure productes
                </a>
                {!isAuthenticated && (
                  <Link to="/register" className="btn btn-outline-light btn-lg px-4">
                    Crea el teu compte
                  </Link>
                )}
              </div>
            </div>
            <div className="col-lg-5 d-none d-lg-flex justify-content-center">
              <div className="hero-art">
                <i className="bi bi-headset-vr"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container features">
        <div className="row g-3">
          {features.map((feature) => (
            <div className="col-6 col-lg-3" key={feature.title}>
              <div className="card feature-card h-100 border-0 shadow-sm text-center">
                <div className="card-body">
                  <div className="feature-icon mx-auto mb-3">
                    <i className={`bi ${feature.icon}`}></i>
                  </div>
                  <h2 className="h6 fw-bold">{feature.title}</h2>
                  <p className="small text-secondary mb-0">{feature.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container pt-5" id="productes">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
          <div>
            <h2 className="fw-bold mb-1">Productes destacats</h2>
            <p className="text-secondary mb-0">Els preferits dels nostres clients</p>
          </div>
          <div className="btn-group" role="group" aria-label="Filtrar per tipus">
            <button
              type="button"
              className={`btn ${filter === 'tots' ? 'btn-dark' : 'btn-outline-dark'}`}
              onClick={() => setFilter('tots')}
            >
              Tots
            </button>
            {Object.entries(types).map(([key, type]) => (
              <button
                type="button"
                key={key}
                className={`btn ${filter === key ? 'btn-dark' : 'btn-outline-dark'}`}
                onClick={() => setFilter(key)}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {visibleProducts.map((product) => {
            const type = types[product.tipus]
            const inStock = product.stock > 0
            const inCart = items.find((item) => item._id === product._id)
            const atMax = Boolean(inCart) && inCart.quantity >= product.stock
            return (
              <div className="col" key={product._id}>
                <div className="card product-card h-100 border-0 shadow-sm">
                  <div className={`product-visual product-visual-${product.tipus}`}>
                    <i className={`bi ${type.icon}`}></i>
                    {!inStock && <span className="sold-out">Esgotat</span>}
                  </div>
                  <div className="card-body d-flex flex-column">
                    <small className="text-uppercase text-secondary fw-semibold">
                      {type.single}
                    </small>
                    <h3 className="h5 card-title mt-1">{product.nom}</h3>
                    <p className="card-text text-secondary">{product.descripcio}</p>
                    <div className="mt-auto">
                      <div className="d-flex justify-content-between align-items-center mb-3">
                        <span className="fs-4 fw-bold">{formatPrice(product.preu)}</span>
                        <small className={inStock ? 'text-success' : 'text-danger'}>
                          <i
                            className={`bi ${inStock ? 'bi-check-circle' : 'bi-x-circle'} me-1`}
                          ></i>
                          {inStock ? 'En estoc' : 'Esgotat'}
                        </small>
                      </div>
                      <button
                        type="button"
                        className="btn btn-primary w-100"
                        disabled={!inStock || atMax}
                        onClick={() => addItem(product)}
                      >
                        <i className="bi bi-cart-plus me-2"></i>
                        {!inStock ? 'Esgotat' : atMax ? 'Màxim al carret' : 'Afegir al carret'}
                      </button>
                      {inCart && (
                        <small className="d-block text-center text-secondary mt-2">
                          Al carret: {inCart.quantity}
                        </small>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {!isAuthenticated && (
        <section className="container pt-5">
          <div className="cta text-white text-center rounded-4 p-5">
            <h2 className="fw-bold mb-2">Uneix-te a la comunitat</h2>
            <p className="mb-4 hero-text">
              Crea el teu compte i no et perdis cap novetat de realitat virtual.
            </p>
            <Link to="/register" className="btn btn-light btn-lg px-4">
              Crear compte gratuït
            </Link>
          </div>
        </section>
      )}

      <CartButton onClick={openCart} />
      <CartDrawer open={cartOpen} onClose={closeCart} />
    </div>
  )
}

export default Home
