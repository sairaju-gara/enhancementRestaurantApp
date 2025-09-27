import {MdDelete} from 'react-icons/md'

import CartContext from '../../context/CartContext'

import './index.css'

const CartItem = props => (
  <CartContext.Consumer>
    {value => {
      const {
        removeCartItem,
        cartList,
        incrementCartItemQuantity,
        decrementCartItemQuantity,
      } = value
      const {itemDetails, itemsCount} = props
      const {quantity} = itemDetails
      console.log(quantity)
      const {
        dishId,
        dishName,
        dishPrice,
        dishImage,
        dishCurrenc,
        dishCalories,
        dishDescription,
        dishAvailability,
        dishType,
        nextUrl,
        addonCat,
        dishCurrency,
      } = itemDetails
      return (
        <li className="category-item">
          <div className="category-description-con">
            <h1 className="dish-name">{dishName}</h1>
            <p>{`${dishCurrency} ${dishPrice * quantity}`}</p>

            <div className="add-on-con">
              <button
                type="button"
                className="decrese-btn"
                onClick={() => decrementCartItemQuantity(itemDetails)}
              >
                -
              </button>
              <p className="quantity">
                {quantity > 0 ? quantity : removeCartItem(dishId)}
              </p>
              <button
                type="button"
                className="increse-btn"
                onClick={() => incrementCartItemQuantity(itemDetails)}
              >
                +
              </button>
            </div>
          </div>

          <img src={dishImage} alt={dishName} className="category-img" />
          <button
            type="button"
            className="remove-btn"
            onClick={() => removeCartItem(dishId)}
          >
            <MdDelete />
          </button>
        </li>
      )
    }}
  </CartContext.Consumer>
)
export default CartItem
