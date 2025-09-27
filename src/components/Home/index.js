import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Header from '../Header'

import MenuItem from '../MenuItem'
import CategoryItem from '../CategoryItem'
import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  apiSuccessView: 'SUCCESS',
  apiFailureView: 'FAILURE',
  apiLoadingView: 'LOADING',
}

class Home extends Component {
  state = {
    restarantData: [],
    selectedCategoryId: null,
    cartItems: {},
    apiStatus: apiStatusConstants.initial,
  }

  componentDidMount() {
    this.getRestaurantData()
  }

  getFormattedData = data => ({
    restaurantId: data.restaurant_id,
    restaurantName: data.restaurant_name,
    restaurantImage: data.restaurant_image,
    tableId: data.table_id,
    tableName: data.table_name,
    branchName: data.branch_name,
    nextUrl: data.nexturl,
    tableMenuList: data.table_menu_list.map(category => ({
      menuCategory: category.menu_category,
      menuCategoryId: category.menu_category_id,
      menuCategoryImage: category.menu_category_image,
      categoryDishes: category.category_dishes.map(dish => ({
        dishId: dish.dish_id,
        dishName: dish.dish_name,
        dishPrice: dish.dish_price,
        dishImage: dish.dish_image,
        dishCurrency: dish.dish_currency,
        dishCalories: dish.dish_calories,
        dishDescription: dish.dish_description,
        dishAvailability: dish.dish_Availability,
        dishType: dish.dish_Type,
        nextUrl: dish.nexturl,
        addonCat: dish.addonCat,
      })),
    })),
  })

  getRestaurantData = async () => {
    this.setState({apiStatus: apiStatusConstants.apiLoadingView})
    const apiUrl =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(apiUrl)
    if (response.ok === true) {
      const data = await response.json()

      const formattedData = data.map(item => this.getFormattedData(item))

      // const defaultCategoryId = formattedData[0]?.tableMenuList[0]?.menuCategoryId

      const defaultCategoryId =
        formattedData.length > 0 && formattedData[0].tableMenuList.length > 0
          ? formattedData[0].tableMenuList[0].menuCategoryId
          : null

      this.setState({
        restarantData: formattedData,
        selectedCategoryId: defaultCategoryId,
        apiStatus: apiStatusConstants.apiSuccessView,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.apiFailureView})
    }
  }

  changeSelectedCategory = categoryId =>
    this.setState({selectedCategoryId: categoryId})

  increaseItemsCount = dishId => {
    this.setState(prev => {
      const prevQuantity = prev.cartItems[dishId] || 0
      return {
        cartItems: {
          ...prev.cartItems,
          [dishId]: prevQuantity + 1,
        },
      }
    })
  }

  decreaseItemsCount = dishId => {
    this.setState(prevState => {
      const prevQuantity = prevState.cartItems[dishId] || 0
      if (prevQuantity <= 0) return {}
      const updatedCart = {
        ...prevState.cartItems,
        [dishId]: prevQuantity - 1,
      }

      return {cartItems: updatedCart}
    })
  }

  renderSuccessView = () => {
    const {restarantData, selectedCategoryId, cartItems} = this.state

    const tableMenuList =
      restarantData.length > 0 ? restarantData[0].tableMenuList : []

    const activeCategory =
      tableMenuList.find(cat => cat.menuCategoryId === selectedCategoryId) || {}
    const categoryDishes = activeCategory.categoryDishes || []

    const restaurantName = restarantData[0]?.restaurantName ?? null
    return (
      <div className="app-container">
        <div className="restaurant-header">
          <Header restaurantName={restaurantName} />
        </div>
        <ul className="menu-container">
          {tableMenuList.map(eachMenu => (
            <MenuItem
              key={eachMenu.menuCategoryId}
              menuDetails={eachMenu}
              changeSelectedCategory={this.changeSelectedCategory}
              isActiveTab={eachMenu.menuCategoryId === selectedCategoryId}
            />
          ))}
        </ul>
        <ul className="category-items-container">
          {categoryDishes.map(each => (
            <CategoryItem
              key={each.dishId}
              categoryDetails={each}
              decreaseItemsCount={this.decreaseItemsCount}
              increaseItemsCount={this.increaseItemsCount}
              quantity={cartItems[each.dishId] || 0}
            />
          ))}
        </ul>
      </div>
    )
  }

  renderFailureView = () => (
    <div>
      <img
        src="https://assets.ccbp.in/frontend/react-js/tech-era/failure-img.png"
        alt="failure view"
        className="failure-view"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for</p>
      <button
        type="button"
        className="retry-btn"
        onClick={this.getRestaurantData}
      >
        Retry
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div data-testid="loader">
      <Loader type="TailSpin" color="#00BFFF" height={50} width={50} />
    </div>
  )

  renderFinalResultsView = () => {
    const {apiStatus} = this.state
    switch (apiStatus) {
      case apiStatusConstants.apiFailureView:
        return this.renderFailureView()
      case apiStatusConstants.apiLoadingView:
        return this.renderLoadingView()
      case apiStatusConstants.apiSuccessView:
        return this.renderSuccessView()
      default:
        return null
    }
  }

  render() {
    return <div>{this.renderFinalResultsView()}</div>
  }
}

export default Home
