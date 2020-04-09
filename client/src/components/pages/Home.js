import React, { useContext, useEffect, Fragment } from "react";
import AuthContext from "../../context/auth/authContext";

const Home = () => {
  const authContext = useContext(AuthContext);

  useEffect(() => {
    authContext.loadUser();
    // eslint-disable-next-line
  }, []);

  return (
    <Fragment>
      <div className="grid-2"></div>
      <div className="grid-2"></div>
    </Fragment>
  );
};

export default Home;
