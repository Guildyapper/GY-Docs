import DefaultTheme from "vitepress/theme";
import Layout from "./Layout.vue";
import ScreenshotFigure from "./components/ScreenshotFigure.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app }) {
    app.component("ScreenshotFigure", ScreenshotFigure);
  },
};
