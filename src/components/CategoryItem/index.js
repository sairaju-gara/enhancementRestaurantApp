import CartContext from '../../context/CartContext'

import './index.css'

const CategoryItem = props => (
  <CartContext.Consumer>
    {value => {
      const {addCartItem} = value
      const {
        categoryDetails,
        increaseItemsCount,
        decreaseItemsCount,
        quantity,
      } = props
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
      } = categoryDetails

      const onAddCartItem = () => addCartItem({...categoryDetails, quantity})

      return (
        <li className="category-item">
          <div className="category-description-con">
            <h1 className="dish-name">{dishName}</h1>
            <p>{`${dishCurrency} ${dishPrice}`}</p>
            <p>{dishDescription}</p>
            {dishAvailability && (
              <div className="add-on-con">
                <button
                  type="button"
                  className="decrese-btn"
                  onClick={() => decreaseItemsCount(dishId)}
                >
                  -
                </button>
                <p className="quantity">{quantity}</p>
                <button
                  type="button"
                  className="increse-btn"
                  onClick={() => increaseItemsCount(dishId)}
                >
                  +
                </button>
              </div>
            )}
            {dishAvailability && quantity > 0 ? (
              <button
                type="button"
                className="add-cart-btn"
                onClick={onAddCartItem}
              >
                ADD TO CART
              </button>
            ) : (
              ''
            )}
            {dishAvailability && addonCat.length > 0 && (
              <p className="available-desc">Customizations Available</p>
            )}
            {!dishAvailability && addonCat.length === 0 ? (
              <p className="not-available-desc">Not Available</p>
            ) : null}
          </div>
          <p className="calories">{`${dishCalories} calories`}</p>
          <img src={dishImage} alt={dishName} className="category-img" />
        </li>
      )
    }}
  </CartContext.Consumer>
)
export default CategoryItem
