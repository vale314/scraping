import {
  SCRAPING_URL,
  SCRAPING_FAIL,
  CLEAR_ERRORS,
  SCRAPING_TEXT,
} from "../types";

export default (state, action) => {
  switch (action.type) {
    case SCRAPING_TEXT:
      return {
        ...state,
        text: action.payload,
        err: "",
      };
    case SCRAPING_URL:
      return {
        ...state,
        data: action.payload,
        err: "",
      };
    case SCRAPING_FAIL:
      return {
        ...state,
        data: [],
        text: "",
        err: action.payload,
      };
    case CLEAR_ERRORS:
      return {
        ...state,
        err: "",
      };
    default:
      return state;
  }
};
