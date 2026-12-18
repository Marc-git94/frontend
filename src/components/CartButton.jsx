import { useCart } from '../context/useCart.js'

function CartButton({ onClick }) {
  const { totalItems } = useCart()

  return (
    <button
      type="button"
      className="cart-fab"
      onClick={onClick}
      aria-label={`Obrir el carret (${totalItems} productes)`}
    >
      <i className="bi bi-cart3"></i>
      {totalItems > 0 && (
        <span key={totalItems} className="cart-fab-badge">
          {totalItems}
        </span>
      )}
    </button>
  )
}

export default CartButton
