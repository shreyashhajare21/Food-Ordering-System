import {
  CREATE_RESTAURANT_REQUEST,
  CREATE_RESTAURANT_SUCCESS,
  CREATE_RESTAURANT_FAILURE,
  GET_ALL_RESTAURANTS_REQUEST,
  GET_ALL_RESTAURANTS_SUCCESS,
  GET_ALL_RESTAURANTS_FAILURE,
  DELETE_RESTAURANT_REQUEST,
  DELETE_RESTAURANT_SUCCESS,
  DELETE_RESTAURANT_FAILURE,
  UPDATE_RESTAURANT_REQUEST,
  UPDATE_RESTAURANT_SUCCESS,
  UPDATE_RESTAURANT_FAILURE,
  GET_RESTAURANT_BY_ID_REQUEST,
  GET_RESTAURANT_BY_ID_SUCCESS,
  GET_RESTAURANT_BY_ID_FAILURE,
  GET_RESTAURANT_BY_USER_ID_REQUEST,
  GET_RESTAURANT_BY_USER_ID_SUCCESS,
  GET_RESTAURANT_BY_USER_ID_FAILURE,
  UPDATE_RESTAURANT_STATUS_REQUEST,
  UPDATE_RESTAURANT_STATUS_SUCCESS,
  UPDATE_RESTAURANT_STATUS_FAILURE,
  CREATE_EVENTS_REQUEST,
  CREATE_EVENTS_SUCCESS,
  CREATE_EVENTS_FAILURE,
  GET_ALL_EVENTS_REQUEST,
  GET_ALL_EVENTS_SUCCESS,
  GET_ALL_EVENTS_FAILURE,
  DELETE_EVENTS_REQUEST,
  DELETE_EVENTS_SUCCESS,
  DELETE_EVENTS_FAILURE,
  GET_RESTAURANTS_EVENTS_REQUEST,
  GET_RESTAURANTS_EVENTS_SUCCESS,
  GET_RESTAURANTS_EVENTS_FAILURE,
  CREATE_CATEGORY_REQUEST,
  CREATE_CATEGORY_SUCCESS,
  CREATE_CATEGORY_FAILURE,
  GET_RESTAURANTS_CATEGORY_REQUEST,
  GET_RESTAURANTS_CATEGORY_SUCCESS,
  GET_RESTAURANTS_CATEGORY_FAILURE,
} from "./ActionType";

const initialState = {
  restaurants: [],
  userRestaurants: [],
  restaurant: null,
  events: [],
  restaurantEvents: [],
  categories: [],
  restaurantCategories: [],
  loading: false,
  error: null,
  success: null,
};

export const restaurantReducer = (state = initialState, action) => {
  switch (action.type) {
    case CREATE_RESTAURANT_REQUEST:
    case GET_ALL_RESTAURANTS_REQUEST:
    case GET_RESTAURANT_BY_ID_REQUEST:
    case GET_RESTAURANT_BY_USER_ID_REQUEST:
    case UPDATE_RESTAURANT_REQUEST:
    case DELETE_RESTAURANT_REQUEST:
    case UPDATE_RESTAURANT_STATUS_REQUEST:
    case CREATE_EVENTS_REQUEST:
    case GET_ALL_EVENTS_REQUEST:
    case DELETE_EVENTS_REQUEST:
    case GET_RESTAURANTS_EVENTS_REQUEST:
    case CREATE_CATEGORY_REQUEST:
    case GET_RESTAURANTS_CATEGORY_REQUEST:
      return { ...state, loading: true, error: null, success: null };

    case CREATE_RESTAURANT_SUCCESS:
      return {
        ...state,
        loading: false,
        restaurants: [action.payload, ...state.restaurants],
        success: "Restaurant created successfully",
      };
    case GET_ALL_RESTAURANTS_SUCCESS:
      return { ...state, loading: false, restaurants: action.payload };
    case GET_RESTAURANT_BY_ID_SUCCESS:
      return { ...state, loading: false, restaurant: action.payload };
    case GET_RESTAURANT_BY_USER_ID_SUCCESS:
      return { ...state, loading: false, userRestaurants: action.payload };
    case UPDATE_RESTAURANT_SUCCESS:
    case UPDATE_RESTAURANT_STATUS_SUCCESS:
      return {
        ...state,
        loading: false,
        restaurants: state.restaurants.map((r) =>
          r.id === action.payload.id ? action.payload : r,
        ),
        success: "Restaurant updated successfully",
      };
    case DELETE_RESTAURANT_SUCCESS:
      return {
        ...state,
        loading: false,
        restaurants: state.restaurants.filter((r) => r.id !== action.payload),
        success: "Restaurant deleted successfully",
      };

    case CREATE_EVENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        events: [action.payload, ...state.events],
        success: "Event created successfully",
      };
    case GET_ALL_EVENTS_SUCCESS:
      return { ...state, loading: false, events: action.payload };
    case DELETE_EVENTS_SUCCESS:
      return {
        ...state,
        loading: false,
        events: state.events.filter((e) => e.id !== action.payload),
        success: "Event deleted successfully",
      };
    case GET_RESTAURANTS_EVENTS_SUCCESS:
      return { ...state, loading: false, restaurantEvents: action.payload };

    case CREATE_CATEGORY_SUCCESS:
      return {
        ...state,
        loading: false,
        categories: [action.payload, ...state.categories],
        success: "Category created successfully",
      };
    case GET_RESTAURANTS_CATEGORY_SUCCESS:
      return {
        ...state,
        restaurantCategories: action.payload,
        loading: false,
      };

    case CREATE_RESTAURANT_FAILURE:
    case GET_ALL_RESTAURANTS_FAILURE:
    case GET_RESTAURANT_BY_ID_FAILURE:
    case GET_RESTAURANT_BY_USER_ID_FAILURE:
    case UPDATE_RESTAURANT_FAILURE:
    case DELETE_RESTAURANT_FAILURE:
    case UPDATE_RESTAURANT_STATUS_FAILURE:
    case CREATE_EVENTS_FAILURE:
    case GET_ALL_EVENTS_FAILURE:
    case DELETE_EVENTS_FAILURE:
    case GET_RESTAURANTS_EVENTS_FAILURE:
    case CREATE_CATEGORY_FAILURE:
    case GET_RESTAURANTS_CATEGORY_FAILURE:
      return { ...state, loading: false, error: action.payload };

    default:
      return state;
  }
};
