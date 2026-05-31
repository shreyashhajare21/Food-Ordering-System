import { api } from "../../config/api";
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

export const createRestaurant = (reqData) => async (dispatch) => {
  const { jwt, data, navigate } = reqData;
  dispatch({ type: CREATE_RESTAURANT_REQUEST });
  try {
    const res = await api.post("/api/admin/restaurants", data, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: CREATE_RESTAURANT_SUCCESS, payload: res.data });
    if (navigate) navigate("/admin/restaurant");
  } catch (error) {
    dispatch({ type: CREATE_RESTAURANT_FAILURE, payload: error });
  }
};

export const getAllRestaurants = (reqData) => async (dispatch) => {
  const { jwt } = reqData || {};

  dispatch({ type: GET_ALL_RESTAURANTS_REQUEST });

  try {
    const res = await api.get("/api/restaurants", {
      headers: jwt ? { Authorization: `Bearer ${jwt}` } : {},
    });

    console.log("Restaurant API Response:", res.data);

    dispatch({
      type: GET_ALL_RESTAURANTS_SUCCESS,
      payload: res.data || [],
    });
  } catch (error) {
    console.log("Restaurant API ERROR:", error);

    dispatch({
      type: GET_ALL_RESTAURANTS_FAILURE,
      payload: error,
    });
  }
};

export const getRestaurantById = (reqData) => async (dispatch) => {
  const { jwt, id } = reqData;
  dispatch({ type: GET_RESTAURANT_BY_ID_REQUEST });
  try {
    const res = await api.get(`/api/restaurants/${id}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: GET_RESTAURANT_BY_ID_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: GET_RESTAURANT_BY_ID_FAILURE, payload: error });
  }
};

export const getRestaurantByUserId = (reqData) => async (dispatch) => {
  const { jwt } = reqData;
  dispatch({ type: GET_RESTAURANT_BY_USER_ID_REQUEST });
  try {
    const res = await api.get(`/api/admin/restaurants/user`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: GET_RESTAURANT_BY_USER_ID_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: GET_RESTAURANT_BY_USER_ID_FAILURE, payload: error });
  }
};

export const updateRestaurant = (reqData) => async (dispatch) => {
  const { jwt, id, data } = reqData;
  dispatch({ type: UPDATE_RESTAURANT_REQUEST });
  try {
    const res = await api.put(`/api/admin/restaurants/${id}`, data, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: UPDATE_RESTAURANT_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: UPDATE_RESTAURANT_FAILURE, payload: error });
  }
};

export const deleteRestaurant = (reqData) => async (dispatch) => {
  const { jwt, id } = reqData;
  dispatch({ type: DELETE_RESTAURANT_REQUEST });
  try {
    await api.delete(`/api/admin/restaurants/${id}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: DELETE_RESTAURANT_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_RESTAURANT_FAILURE, payload: error });
  }
};

export const updateRestaurantStatus = (reqData) => async (dispatch) => {
  const { jwt, id, data } = reqData;
  dispatch({ type: UPDATE_RESTAURANT_STATUS_REQUEST });
  try {
    const res = await api.put(`/api/admin/restaurants/${id}/status`, data, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: UPDATE_RESTAURANT_STATUS_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: UPDATE_RESTAURANT_STATUS_FAILURE, payload: error });
  }
};

export const createEvent = (reqData) => async (dispatch) => {
  const { jwt, data, navigate } = reqData;
  dispatch({ type: CREATE_EVENTS_REQUEST });
  try {
    const res = await api.post("/api/admin/events", data, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: CREATE_EVENTS_SUCCESS, payload: res.data });
    if (navigate) navigate("/admin/events");
  } catch (error) {
    dispatch({ type: CREATE_EVENTS_FAILURE, payload: error });
  }
};

export const getAllEvents = (reqData) => async (dispatch) => {
  const { jwt } = reqData || {};
  dispatch({ type: GET_ALL_EVENTS_REQUEST });
  try {
    const res = await api.get("/api/admin/events", {
      headers: jwt ? { Authorization: `Bearer ${jwt}` } : {},
    });
    dispatch({ type: GET_ALL_EVENTS_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: GET_ALL_EVENTS_FAILURE, payload: error });
  }
};

export const deleteEvent = (reqData) => async (dispatch) => {
  const { jwt, id } = reqData;
  dispatch({ type: DELETE_EVENTS_REQUEST });
  try {
    await api.delete(`/api/admin/events/${id}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: DELETE_EVENTS_SUCCESS, payload: id });
  } catch (error) {
    dispatch({ type: DELETE_EVENTS_FAILURE, payload: error });
  }
};

export const getRestaurantsEvents = (reqData) => async (dispatch) => {
  const { jwt, id } = reqData;
  dispatch({ type: GET_RESTAURANTS_EVENTS_REQUEST });
  try {
    const res = await api.get(`/api/admin/events/restaurant/${id}`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: GET_RESTAURANTS_EVENTS_SUCCESS, payload: res.data });
  } catch (error) {
    dispatch({ type: GET_RESTAURANTS_EVENTS_FAILURE, payload: error });
  }
};

export const createCategory = (reqData) => async (dispatch) => {
  const { jwt, data, navigate } = reqData;
  dispatch({ type: CREATE_CATEGORY_REQUEST });
  try {
    const res = await api.post("/api/admin/categories", data, {
      headers: { Authorization: `Bearer ${jwt}` },
    });
    dispatch({ type: CREATE_CATEGORY_SUCCESS, payload: res.data });
    if (navigate) navigate("/admin/categories");
  } catch (error) {
    dispatch({ type: CREATE_CATEGORY_FAILURE, payload: error });
  }
};

export const getRestaurantsCategory = (reqData) => async (dispatch) => {
  const { jwt, id } = reqData;

  dispatch({ type: GET_RESTAURANTS_CATEGORY_REQUEST });

  try {
    const res = await api.get(`/api/admin/restaurants/${id}/categories`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });

    console.log("CATEGORY RESPONSE:", res.data);

    dispatch({
      type: GET_RESTAURANTS_CATEGORY_SUCCESS,
      payload: res.data,
    });
  } catch (error) {
    console.log("CATEGORY ERROR:", error);

    dispatch({
      type: GET_RESTAURANTS_CATEGORY_FAILURE,
      payload: error,
    });
  }
};
