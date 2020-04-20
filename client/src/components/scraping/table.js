import React, { useState, useEffect } from "react";
import MaterialTable from "material-table";

export default function MaterialTableDemo({ data }) {
  const [state, setState] = useState({
    columns: [
      { title: "Word", field: "word" },
      { title: "Key", field: "token" },
    ],
    data: [],
  });

  useEffect(() => {
    if (data.length > 0) {
      setState((prevState) => {
        return { ...prevState, data: data };
      });
    }
  }, [data]);

  //useEffect(() => {
  //  console.log(state);
  //}, [state]);

  return (
    <React.StrictMode>
      <MaterialTable
        title="Editable Example"
        columns={state.columns}
        data={state.data}
        editable={{
          onRowAdd: (newData) =>
            new Promise((resolve) => {
              setTimeout(() => {
                resolve();
                setState((prevState) => {
                  const data = [...prevState.data];
                  data.push(newData);
                  return { ...prevState, data };
                });
              }, 600);
            }),
          onRowUpdate: (newData, oldData) =>
            new Promise((resolve) => {
              setTimeout(() => {
                resolve();
                if (oldData) {
                  setState((prevState) => {
                    const data = [...prevState.data];
                    if (typeof newData.token === "string") {
                      newData.token = newData.token.split(",");
                    }
                    data[data.indexOf(oldData)] = newData;
                    return { ...prevState, data };
                  });
                }
              }, 600);
            }),
          onRowDelete: (oldData) =>
            new Promise((resolve) => {
              setTimeout(() => {
                resolve();
                setState((prevState) => {
                  const data = [...prevState.data];
                  data.splice(data.indexOf(oldData), 1);
                  return { ...prevState, data };
                });
              }, 600);
            }),
        }}
      />
    </React.StrictMode>
  );
}
