import {Component} from 'react'

import CartContext from '../../context/CartContext'
import CartItem from '../CartItem'
import Header from '../Header'
import EmptyCartView from '../EmptyCartView'

import './index.css'

class Cart extends Component {
  render() {
    return (
      <CartContext.Consumer>
        {value => {
          const {cartList, removeAllCartItems} = value

          return (
            <>
              <Header />
              {cartList.length === 0 ? (
                <EmptyCartView />
              ) : (
                <div className="cart-items-container">
                  <h1>My Cart</h1>
                  <button
                    type="button"
                    className="remove-btn"
                    onClick={removeAllCartItems}
                  >
                    Remove All
                  </button>
                  <ul>
                    {cartList.map(eachItem => (
                      <CartItem key={eachItem.dishId} itemDetails={eachItem} />
                    ))}
                  </ul>
                </div>
              )}
            </>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default Cart
