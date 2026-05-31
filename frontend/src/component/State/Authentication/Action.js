import axios from "axios";
import {
  REGISTER_REQUEST,
  REGISTER_SUCCESS,
  REGISTER_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  GET_USER_REQUEST,
  GET_USER_SUCCESS,
  GET_USER_FAILURE,
  ADD_TO_FAVORITE_REQUEST,
  ADD_TO_FAVORITE_SUCCESS,
  ADD_TO_FAVORITE_FAILURE,
  LOGOUT
} from "./ActionType";
import { api, API_URL } from "../../config/api";

export const registerUser = (reqData) => async (dispatch) => {
  dispatch({ type: REGISTER_REQUEST });

  try {
    const { data } = await axios.post(`${API_URL}/auth/signup`, reqData.userData);

    if (data.Jwt) {
      localStorage.setItem("jwt", data.Jwt);

      dispatch({ type: REGISTER_SUCCESS, payload: data.Jwt });
      dispatch(getUser(data.Jwt)); 

      if (data.role === "ROLE_RESTAURANT_OWNER") {
        reqData.navigate("/admin/restaurant");
      } else {
        reqData.navigate("/");
      }
    }

    console.log("register profile success:", data);

  } catch (error) {
    dispatch({ type: REGISTER_FAILURE, payload: error });
    console.log("error", error);
  }
};

export const loginUser = (reqData) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });

  try {
    const { data } = await axios.post(`${API_URL}/auth/signin`, reqData.userData);

    if (data.Jwt) {
      localStorage.setItem("jwt", data.Jwt);
      dispatch({ type: LOGIN_SUCCESS, payload: data.Jwt });
      dispatch(getUser(data.Jwt)); 

      if (data.role === "ROLE_RESTAURANT_OWNER") {
        reqData.navigate("/admin/restaurant");
      } else {
        reqData.navigate("/");
      }
    }

    console.log("login profile:", data);

  } catch (error) {
    dispatch({ type: LOGIN_FAILURE, payload: error });
    console.log("error", error);
  }
};

export const getUser = (jwt) => async (dispatch) => {
  dispatch({ type: GET_USER_REQUEST });

  if (!jwt) return; 

  try {
    const { data } = await api.get(`/api/users/profile`, {
      headers: { Authorization: `Bearer ${jwt}` },
    });

    dispatch({ type: GET_USER_SUCCESS, payload: data });
    console.log("User profile:", data);

  } catch (error) {
    dispatch({ type: GET_USER_FAILURE, payload: error });
    console.log("error", error);
  }
};

export const addToFavorite = ({ jwt, restaurantId }) => async (dispatch) => {
  dispatch({ type: ADD_TO_FAVORITE_REQUEST });

  try {
    const { data } = await api.put(
      `/api/restaurants/${restaurantId}/add-favorites`,
      {},
      { headers: { Authorization: `Bearer ${jwt}` } }
    );

    dispatch({ type: ADD_TO_FAVORITE_SUCCESS, payload: data });
    console.log("Added to favorites:", data);

  } catch (error) {
    dispatch({ type: ADD_TO_FAVORITE_FAILURE, payload: error });
    console.log("error", error);
  }
};

export const logout = () => async (dispatch) => {
  try {
    localStorage.clear();
    dispatch({ type: LOGOUT });
    console.log("logout success");
  } catch (error) {
    console.log("error", error);
  }
};