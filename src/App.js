import {Component} from 'react'
import {FaShoppingCart} from 'react-icons/fa'

import MenuItem from './components/MenuItem'
import CategoryItem from './components/CategoryItem'
import './App.css'

class App extends Component {
  state = {
    restarantData: [],
    itemsCount: 0,
    selectedCategoryId: null,

    cartItems: {},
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
    const apiUrl =
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details'
    const response = await fetch(apiUrl)
    const data = await response.json()

    const formattedData = data.map(item => this.getFormattedData(item))

    //const defaultCategoryId = formattedData[0]?.tableMenuList[0]?.menuCategoryId

    const defaultCategoryId =
      formattedData.length > 0 && formattedData[0].tableMenuList.length > 0
        ? formattedData[0].tableMenuList[0].menuCategoryId
        : null

    this.setState({
      restarantData: formattedData,
      selectedCategoryId: defaultCategoryId,
    })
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
        itemsCount: prev.itemsCount + 1,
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

      return {cartItems: updatedCart, itemsCount: prevState.itemsCount - 1}
    })
  }

  render() {
    const {restarantData, itemsCount, selectedCategoryId, cartItems} =
      this.state

    const branchName =
      restarantData.length > 0 ? restarantData[0].branchName : ''

    const tableMenuList =
      restarantData.length > 0 ? restarantData[0].tableMenuList : []

    const activeCategory =
      tableMenuList.find(cat => cat.menuCategoryId === selectedCategoryId) || {}
    const categoryDishes = activeCategory.categoryDishes || []

    console.log(categoryDishes)

    return (
      <div className="app-container">
        <div className="restaurant-header">
          <h1 className="restaurant-heading">{restaurant_name}</h1>
          <div>
            <p>My Orders</p>
            <FaShoppingCart className="restaurant-img" />
            {itemsCount > 0 && (
              <span className="items-count">{itemsCount}</span>
            )}
          </div>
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
}

export default App

/*
increaseItemsCount = id => {
    this.setState(prev => ({itemsCount: prev.itemsCount + 1}))
  }

  decreaseItemsCount = id => {
    this.setState(prev => ({itemsCount: prev.itemsCount - 1}))
  }

  */
