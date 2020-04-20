import React, { useReducer } from "react";
import axios from "axios";
import ScrapingContext from "./scrapingContext";
import scrapingReducer from "./scrapingReducer";
import setAuthToken from "../../utils/setAuthToken";
import {
  SCRAPING_FAIL,
  SCRAPING_URL,
  CLEAR_ERRORS,
  SCRAPING_TEXT,
} from "../types";

const ScrapingState = (props) => {
  const initialState = {
    data: [],
    text: "",
    err: "",
  };

  const [state, dispatch] = useReducer(scrapingReducer, initialState);

  // Load User
  const sendUrl = async (formData) => {
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
    };

    if (localStorage.token) {
      setAuthToken(localStorage.token);
    }

    try {
      const res = await axios.post("/api/scraping", formData, config);

      const filteredArr = res.data.data.reduce((acc, current) => {
        const x = acc.find((item) => item.word === current.word);
        if (!x) {
          return acc.concat([current]);
        } else {
          return acc;
        }
      }, []);

      dispatch({
        type: SCRAPING_URL,
        payload: filteredArr,
      });
      dispatch({
        type: SCRAPING_TEXT,
        payload: res.data.text,
      });
    } catch (err) {
      dispatch({ type: SCRAPING_FAIL });
    }
  };

  // Clear Errors
  const clearErrors = () => dispatch({ type: CLEAR_ERRORS });

  return (
    <ScrapingContext.Provider
      value={{
        data: state.data,
        error: state.err,
        text: state.text,
        sendUrl,
        clearErrors,
      }}
    >
      {props.children}
    </ScrapingContext.Provider>
  );
};

export default ScrapingState;
