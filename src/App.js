import {Switch, Route, BrowserRouter} from 'react-router-dom'
import {Component} from 'react'

import Home from './components/Home'
import Login from './components/Login'
import Cart from './components/Cart'
import ProtectedRoute from './components/ProtectedRoute'
import CartContext from './context/CartContext'

import './App.css'

class App extends Component {
  state = {
    cartList: [],
  }

  getCartItemsCount = () => {
    const {cartList} = this.state
    return cartList.reduce((acc, item) => acc + item.quantity, 0)
  }

  removeCartItem = categoryId => {
    const {cartList} = this.state
    return this.setState({
      cartList: cartList.filter(eachItem => eachItem.dishId !== categoryId),
    })
  }

  removeAllCartItems = () => this.setState({cartList: []})

  addCartItem = category => {
    const {cartList} = this.state

    const hasCategory = cartList.find(item => item.dishId === category.dishId)

    if (hasCategory) {
      this.setState({
        cartList: cartList.map(item =>
          item.dishId === category.dishId
            ? {...item, quantity: item.quantity + (category.quantity || 1)}
            : item,
        ),
      })
    } else {
      this.setState(prevState => ({
        cartList: [
          ...prevState.cartList,
          {...category, quantity: category.quantity || 1},
        ],
      }))
    }
  }

  incrementCartItemQuantity = category => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(item =>
        item.dishId === category.dishId
          ? {...item, quantity: item.quantity + 1}
          : item,
      ),
    }))
  }

  decrementCartItemQuantity = category => {
    this.setState(prevState => ({
      cartList: prevState.cartList.map(item =>
        item.dishId === category.dishId && item.quantity > 0
          ? {...item, quantity: item.quantity - 1}
          : item,
      ),
    }))
  }

  render() {
    const {cartList} = this.state
    return (
      <CartContext.Provider
        value={{
          cartList,
          addCartItem: this.addCartItem,
          removeCartItem: this.removeCartItem,
          incrementCartItemQuantity: this.incrementCartItemQuantity,
          decrementCartItemQuantity: this.decrementCartItemQuantity,
          removeAllCartItems: this.removeAllCartItems,
          itemsCount: this.getCartItemsCount,
        }}
      >
        <BrowserRouter>
          <Switch>
            <Route exact path="/login" component={Login} />
            <ProtectedRoute exact path="/" component={Home} />
            <ProtectedRoute exact path="/cart" component={Cart} />
          </Switch>
        </BrowserRouter>
      </CartContext.Provider>
    )
  }
}
export default App
