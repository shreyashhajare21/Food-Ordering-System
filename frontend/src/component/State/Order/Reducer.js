// Reducers.js

import { LOGOUT } from "../Authentication/ActionType";
import {
  GET_USERS_ORDER_REQUEST,
  GET_USERS_ORDER_SUCCESS,
  GET_USERS_ORDER_FAILURE,
  GET_USERS_NOTIFICATION_REQUEST,
  GET_USERS_NOTIFICATION_SUCCESS,
  GET_USERS_NOTIFICATION_FAILURE,
} from "./ActionType";

const initialState = {
  loading: false,
  orders: [],
  notifications: [],
  error: null,
};

export const orderReducer = (state = initialState, action) => {
  const { type, payload } = action;

  switch (type) {
    case GET_USERS_ORDER_REQUEST:
    case GET_USERS_NOTIFICATION_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
      };

    case GET_USERS_ORDER_SUCCESS:
      return {
        ...state,
        loading: false,
        orders: payload,
        error: null,
      };

    // case GET_USERS_NOTIFICATION_SUCCESS:
    //   return {
    //     ...state,
    //     loading: false,
    //     notifications: payload,
    //     error: null,
    //   };

    case GET_USERS_ORDER_FAILURE:
    case GET_USERS_NOTIFICATION_FAILURE:
      return {
        ...state,
        loading: false,
        error: payload,
      };

    case LOGOUT:
      return initialState;

    default:
      return state;
  }
};
