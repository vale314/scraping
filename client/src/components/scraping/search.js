import React, { useContext, useState } from "react";
import { makeStyles } from "@material-ui/core/styles";
import FormLabel from "@material-ui/core/FormLabel";
import FormControl from "@material-ui/core/FormControl";
import FormGroup from "@material-ui/core/FormGroup";
import FormControlLabel from "@material-ui/core/FormControlLabel";
import Button from "@material-ui/core/Button";
import Checkbox from "@material-ui/core/Checkbox";

import ScrapingContext from "../../context/scraping/scrapingContext";

const useStyles = makeStyles((theme) => ({
  root: {
    display: "flex",
  },
  formControl: {
    margin: theme.spacing(3),
  },
}));

export default function Search() {
  const classes = useStyles();
  const initialState = {
    adjetivo: false,
    adverbio: false,
    preposicion: false,
    sustantivo: false,
    verbo: false,
    pronombre: false,
    persona: false,
  };
  const [state, setState] = useState(initialState);

  const scrapingContext = useContext(ScrapingContext);
  const { resetFieldsAll, generateCloudWords } = scrapingContext;

  const handleChange = (event) => {
    setState({ ...state, [event.target.name]: event.target.checked });
  };

  const {
    adjetivo,
    adverbio,
    preposicion,
    sustantivo,
    verbo,
    pronombre,
    persona,
  } = state;

  const error =
    [
      adjetivo,
      adverbio,
      preposicion,
      sustantivo,
      verbo,
      pronombre,
      persona,
    ].filter((v) => v).length < 2;

  const onClick = (e) => {
    if (e === "send") {
      var arr = [];

      Object.keys(state).map(function (key) {
        if (state[key]) {
          arr.push(`${key}`);
        }
      });

      generateCloudWords(arr);
    } else {
      resetFieldsAll();
      setState(initialState);
    }
  };

  return (
    <FormGroup>
      <FormControl
        required
        error={error}
        component="fieldset"
        className={classes.formControl}
      >
        <FormLabel component="legend">Pick One Or Empty To Show All</FormLabel>
        <FormGroup row>
          <FormControlLabel
            control={
              <Checkbox
                checked={adjetivo}
                onChange={handleChange}
                name="adjetivo"
              />
            }
            label="adjetivo"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={adverbio}
                onChange={handleChange}
                name="adverbio"
              />
            }
            label="Adverbio"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={preposicion}
                onChange={handleChange}
                name="preposicion"
              />
            }
            label="Preposicion"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={sustantivo}
                onChange={handleChange}
                name="sustantivo"
              />
            }
            label="Sustantivo"
          />
          <FormControlLabel
            control={
              <Checkbox checked={verbo} onChange={handleChange} name="verbo" />
            }
            label="Verbo"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={pronombre}
                onChange={handleChange}
                name="pronombre"
              />
            }
            label="Pronombre"
          />
          <FormControlLabel
            control={
              <Checkbox
                checked={persona}
                onChange={handleChange}
                name="persona"
              />
            }
            label="Persona"
          />
        </FormGroup>
      </FormControl>
      <Button variant="contained" onClick={() => onClick("reset")}>
        Reset
      </Button>
      <br />
      <Button
        variant="contained"
        color="primary"
        onClick={() => onClick("send")}
      >
        Send
      </Button>
    </FormGroup>
  );
}
