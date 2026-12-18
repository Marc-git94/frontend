import { useEffect, useRef } from 'react'
import { useCart } from '../context/useCart.js'
import { formatPrice } from '../utils/format.js'

function CartDrawer({ open, onClose }) {
  const { items, totalItems, totalPrice, increaseItem, decreaseItem, removeItem, clearCart } =
    useCart()
  const panelRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    panelRef.current.focus()

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <>
      <div
        ref={panelRef}
        className={`offcanvas offcanvas-end cart-drawer${open ? ' show' : ''}`}
        tabIndex="-1"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        aria-hidden={!open}
      >
        <div className="offcanvas-header border-bottom">
          <h2 className="offcanvas-title h5 mb-0" id="cart-title">
            <i className="bi bi-cart3 me-2"></i>
            El teu carret
            <span className="badge text-bg-primary ms-2">{totalItems}</span>
          </h2>
          <button
            type="button"
            className="btn-close"
            aria-label="Tancar el carret"
            onClick={onClose}
          ></button>
        </div>

        <div className="offcanvas-body">
          {items.length === 0 ? (
            <div className="text-center text-secondary py-5">
              <i className="bi bi-cart-x display-3 d-block mb-3"></i>
              <p className="fw-semibold mb-1">El carret és buit</p>
              <p className="small mb-4">Afegeix productes per començar la teva compra.</p>
              <button type="button" className="btn btn-outline-primary" onClick={onClose}>
                Continuar comprant
              </button>
            </div>
          ) : (
            <ul className="list-unstyled mb-0">
              {items.map((item) => (
                <li key={item._id} className="cart-item d-flex gap-3 py-3">
                  <div className={`cart-item-icon product-visual-${item.tipus}`}>
                    <i
                      className={`bi ${
                        item.tipus === 'casc'
                          ? 'bi-headset-vr'
                          : item.tipus === 'joc'
                            ? 'bi-controller'
                            : 'bi-headphones'
                      }`}
                    ></i>
                  </div>
                  <div className="flex-grow-1">
                    <div className="d-flex justify-content-between gap-2">
                      <span className="fw-semibold">{item.nom}</span>
                      <button
                        type="button"
                        className="btn btn-sm btn-link text-danger p-0"
                        aria-label={`Eliminar ${item.nom}`}
                        onClick={() => removeItem(item._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                    <small className="text-secondary">{formatPrice(item.preu)} / unitat</small>
                    <div className="d-flex justify-content-between align-items-center mt-2">
                      <div className="btn-group btn-group-sm" role="group">
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          aria-label={`Reduir la quantitat de ${item.nom}`}
                          onClick={() => decreaseItem(item._id)}
                        >
                          <i className="bi bi-dash"></i>
                        </button>
                        <span className="btn btn-outline-secondary disabled text-dark px-3">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="btn btn-outline-secondary"
                          aria-label={`Augmentar la quantitat de ${item.nom}`}
                          disabled={item.quantity >= item.stock}
                          onClick={() => increaseItem(item._id)}
                        >
                          <i className="bi bi-plus"></i>
                        </button>
                      </div>
                      <span className="fw-bold">{formatPrice(item.preu * item.quantity)}</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-top p-3">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <span className="fs-5">Total</span>
              <span className="fs-4 fw-bold">{formatPrice(totalPrice)}</span>
            </div>
            <button type="button" className="btn btn-primary btn-lg w-100 mb-2" disabled>
              Finalitzar compra
            </button>
            <button type="button" className="btn btn-outline-danger w-100" onClick={clearCart}>
              <i className="bi bi-trash me-2"></i>
              Buidar el carret
            </button>
            <p className="small text-secondary text-center mt-3 mb-0">
              El pagament encara no està connectat al servidor.
            </p>
          </div>
        )}
      </div>

      {open && <div className="offcanvas-backdrop fade show" onClick={onClose}></div>}
    </>
  )
}

export default CartDrawer
