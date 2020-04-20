import React, { useContext, useEffect, Fragment, useState } from "react";
import AuthContext from "../../context/auth/authContext";
import alertContext from "../../context/alert/alertContext";
import ScrapingContext from "../../context/scraping/scrapingContext";
import Table from "../scraping/table";
import Text from "../scraping/text";

import Grid from "@material-ui/core/Grid";

const Home = () => {
  const authContext = useContext(AuthContext);
  const scrapingContext = useContext(ScrapingContext);

  const { setAlert } = alertContext;
  const { sendUrl, data, text } = scrapingContext;

  useEffect(() => {
    //authContext.loadUser();
    // eslint-disable-next-line
    console.log(text);
  }, [text]);

  const [user, setUser] = useState({
    url: "",
  });

  const { url } = user;

  const onChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    if (url === "") {
      setAlert("Please fill in all fields", "danger");
    } else {
      sendUrl({
        site: url,
      });
    }
  };

  return (
    <Fragment>
      <div className="form-container">
        <h1>
          Ingrese URL <span className="text-primary">URL</span>
        </h1>
        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="url">Link</label>
            <input
              type="url"
              name="url"
              value={url}
              onChange={onChange}
              required
            />
          </div>
        </form>
      </div>
      <div>
        <Table data={data} />
      </div>
      <div>
        <Text text={text} />
      </div>
    </Fragment>
  );
};

export default Home;
