const { merge } = require("webpack-merge");
const singleSpaDefaults = require("webpack-config-single-spa-react-ts");

module.exports = (webpackConfigEnv, argv) => {
  const defaultConfig = singleSpaDefaults({
    orgName: "vutiendat3601",
    projectName: "ssho-dashboard",
    webpackConfigEnv,
    argv,
    outputSystemJS: false,
  });

  return merge(defaultConfig, {
    // modify the webpack config however you'd like to by adding to this object
    devServer: {
      server: "http",
      host: "0.0.0.0",
      port: 3010,
    },
    externals: {
      "single-spa": "single-spa",
      react: "react",
      "react-dom": "react-dom",
      "react-dom/client": "react-dom/client",
      "@emotion/react": "@emotion/react",
      "@emotion/styled": "@emotion/styled",
      "@mui/material": "@mui/material",
    },
  });
};
