import { Container } from "@craiglington/sapling";

export type Theme = "light" | "dark";
export type Layout = "horizontal" | "vertical";

export class StateService {
  private static stateContainer = new Container<{
    theme: Theme;
    mobile: boolean;
    layout: Layout;
    showNav: boolean;
  }>({
    theme: "light",
    mobile: false,
    layout: "horizontal",
    showNav: false
  });

  private static windowResizeEvent = () => {
    this.stateContainer.dispatch("mobile", window.innerWidth <= 450);
    this.stateContainer.dispatch(
      "layout",
      window.innerWidth >= window.innerHeight ? "horizontal" : "vertical"
    );
  };

  public static subscribe = StateService.stateContainer.subscribe.bind(StateService.stateContainer);
  public static dispatch = StateService.stateContainer.dispatch.bind(StateService.stateContainer);
  public static dispatchWithCallback = StateService.stateContainer.dispatchWithCallback.bind(StateService.stateContainer);

  static {
    const storedTheme = localStorage.getItem("theme");
    this.stateContainer.dispatch(
      "theme",
      storedTheme === "dark" ? storedTheme : "light"
    );
    this.stateContainer.subscribe("theme", (currentTheme) => {
      if (currentTheme === "dark") {
        window.document.documentElement.classList.add("dark");
        localStorage.setItem("theme", "dark");
      } else {
        window.document.documentElement.classList.remove("dark");
        localStorage.setItem("theme", "light");
      }
    });

    this.windowResizeEvent();
    window.addEventListener("resize", this.windowResizeEvent);
  }
}
