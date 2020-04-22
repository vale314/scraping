import React, { useContext, useEffect, Fragment, useState } from "react";
import ReactWordcloud from "react-wordcloud";

import AuthContext from "../../context/auth/authContext";
import AlertContext from "../../context/alert/alertContext";
import ScrapingContext from "../../context/scraping/scrapingContext";

import Table from "../scraping/table";
import Text from "../scraping/text";
import Search from "../scraping/search";

import TextField from "@material-ui/core/TextField";
import Button from "@material-ui/core/Button";
import FormGroup from "@material-ui/core/FormGroup";
import LinearProgress from "@material-ui/core/LinearProgress";

const Home = () => {
  const authContext = useContext(AuthContext);
  const scrapingContext = useContext(ScrapingContext);
  const alertContext = useContext(AlertContext);

  const { setAlert } = alertContext;
  const { sendUrl, text, cloudWords, load } = scrapingContext;

  useEffect(() => {
    //authContext.loadUser();
    //eslint-disable-next-line
  }, []);

  const options = {
    colors: ["#1f77b4", "#ff7f0e", "#2ca02c", "#d62728", "#9467bd", "#8c564b"],
    enableTooltip: true,
    fontFamily: "impact",
    fontSizes: [20, 130],
    fontStyle: "normal",
    fontWeight: "normal",
    padding: 1,
    rotations: 3,
    rotationAngles: [0, 90],
    scale: "sqrt",
    spiral: "archimedean",
    transitionDuration: 1000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    border: "solid 1px #ddd",
    background: "#f0f0f0",
  };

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
      <FormGroup>
        <h1>
          Ingrese URL <span className="text-primary">URL</span>
        </h1>
        <form noValidate onSubmit={onSubmit} style={{ marginBottom: "1rem" }}>
          <TextField
            id="standard-basic"
            label="URL"
            name="url"
            fullWidth
            value={url}
            onChange={onChange}
            required
            disabled={load}
          />
        </form>
        <LinearProgress hidden={!load} />

        <Button
          variant="contained"
          color="primary"
          disabled={load}
          onClick={onSubmit}
        >
          Enviar
        </Button>
      </FormGroup>
      <div>
        <Table />
      </div>
      <div>
        <Text text={text} />
      </div>
      <div style={{ marginBottom: ".5rem" }}>
        <Search />
      </div>
      {cloudWords.length === 0 ? (
        <div> </div>
      ) : (
        <Fragment key="words">
          <ReactWordcloud words={cloudWords} options={options} />
        </Fragment>
      )}
    </Fragment>
  );
};

export default Home;
