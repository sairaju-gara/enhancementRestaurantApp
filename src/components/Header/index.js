import {FaShoppingCart} from 'react-icons/fa'
import {Link, withRouter} from 'react-router-dom'
import Cookies from 'js-cookie'
import CartContext from '../../context/CartContext'

import './index.css'

const Header = props => {
  const {history, restaurantName} = props

  const onLogout = () => {
    Cookies.remove('jwt_token')
    history.replace('./login')
  }

  return (
    <CartContext.Consumer>
      {value => {
        const {itemsCount} = value

        return (
          <>
            <Link to="/">
              <h1 className="restaurant-heading">{restaurantName}</h1>
            </Link>
            <div className="cart-logout-field">
              <p>My Orders</p>
              <Link to="/cart">
                <button data-testid="cart" className="cart-btn">
                  <FaShoppingCart />
                  {itemsCount() >= 0 && (
                    <span className="items-count">{itemsCount()}</span>
                  )}
                </button>
              </Link>

              <button type="button" className="logout-btn" onClick={onLogout}>
                Logout
              </button>
            </div>
          </>
        )
      }}
    </CartContext.Consumer>
  )
}
export default withRouter(Header)

/*
return (
    <>
      <Link to="/">
        <h1 className="restaurant-heading">{restaurantName}</h1>
      </Link>
      <div className="cart-logout-field">
        <p>My Orders</p>
        <Link to="/cart">
          <FaShoppingCart className="restaurant-img" />
        </Link>
        {itemsCount > 0 && <span className="items-count">{itemsCount}</span>}

        <button type="button" className="logout-btn" onClick={onLogout}>
          Logout
        </button>
      </div>
    </>
  )
  */
