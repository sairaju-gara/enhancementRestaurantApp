import './index.css'

const MenuItem = props => {
  const {menuDetails, isActiveTab, changeSelectedCategory} = props
  const {menuCategory, menuCategoryId} = menuDetails

  const activeClassName = isActiveTab ? 'active-tab-btn' : ''
  return (
    <button
      type="button"
      className="menu-tab-btn"
      onClick={() => changeSelectedCategory(menuCategoryId)}
    >
      <li className={`menu-item ${activeClassName}`}>{menuCategory}</li>
    </button>
  )
}

export default MenuItem
