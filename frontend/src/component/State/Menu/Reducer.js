// Reducers.js

import * as actionTypes from "./ActionType";

const initialState = {
  menuItems: [],
  search: [],
  loading: false,
  error: null,
  message: null
};

export const menuItemReducer = (state = initialState, action) => {

  switch (action.type) {

    case actionTypes.CREATE_MENUE_ITEM_REQUEST:
    case actionTypes.GET_MENU_BY_RESTAURANT_ID_REQUEST:
    case actionTypes.DELETE_MENU_ITEM_REQUEST:
    case actionTypes.SEARCH_MENU_ITEM_REQUEST:
    case actionTypes.UPDATE_MENU_ITEMS_AVAILABILITY_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        message:null
      };

    case actionTypes.CREATE_MENUE_ITEM_SUCEESS:
      return {
        ...state,
        loading: false,
        menuItems: [...state.menuItems, action.payload],
        message: "Menu item created successfully"
      };

    case actionTypes.GET_MENU_BY_RESTAURANT_ID_SUCCESS:
      return {
        ...state,
        loading: false,
        menuItems: action.payload
      };

    case actionTypes.SEARCH_MENU_ITEM_SUCCESS:
      return {
        ...state,
        loading: false,
        search: action.payload
      };

    case actionTypes.DELETE_MENU_ITEM_SUCEESS:
      return {
        ...state,
        loading: false,
        menuItems: state.menuItems.filter(
          (item) => item.id !== action.payload
        )
      };

    case actionTypes.UPDATE_MENU_ITEMS_AVAILABILITY_SUCCESS:
      return {
        ...state,
        loading: false,
        menuItems: state.menuItems.map((item) =>
          item.id === action.payload.id ? action.payload : item
        )
      };

    case actionTypes.CREATE_MENUE_ITEM_FAILURE:
    case actionTypes.GET_MENU_BY_RESTAURANT_ID_FAILURE:
    case actionTypes.DELETE_MENU_ITEM_FAILURE:
    case actionTypes.SEARCH_MENU_ITEM_FAILURE:
    case actionTypes.UPDATE_MENU_ITEMS_AVAILABILITY_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };

    default:
      return state;
  }
};

export default menuItemReducer;