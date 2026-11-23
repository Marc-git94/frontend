import products from '../data/products.js'

const typeLabels = {
  casc: 'Casc',
  joc: 'Joc',
  accessori: 'Accessori'
}

const typeColors = {
  casc: 'primary',
  joc: 'success',
  accessori: 'secondary'
}

const formatPrice = (price) =>
  new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' }).format(price)

function Home() {
  return (
    <div>
      <section className="p-5 mb-4 bg-body-tertiary rounded-3">
        <h1 className="display-5 fw-bold">Botiga de realitat virtual</h1>
        <p className="fs-5 text-secondary mb-0">
          Cascs, jocs i accessoris per viure la realitat virtual.
        </p>
      </section>

      <h2 className="h4 mb-3">Productes destacats</h2>
      <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
        {products.map((product) => (
          <div className="col" key={product._id}>
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <span className={`badge text-bg-${typeColors[product.tipus]} align-self-start mb-2`}>
                  {typeLabels[product.tipus]}
                </span>
                <h3 className="h5 card-title">{product.nom}</h3>
                <p className="card-text text-secondary">{product.descripcio}</p>
                <div className="mt-auto d-flex justify-content-between align-items-center">
                  <span className="fs-5 fw-semibold">{formatPrice(product.preu)}</span>
                  <small className={product.stock > 0 ? 'text-success' : 'text-danger'}>
                    {product.stock > 0 ? 'En estoc' : 'Esgotat'}
                  </small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
