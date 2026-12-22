import homeTemplate from "./home.component.html?raw";
import homeStyles from "./home.component.css?raw";
import { Component, Router, Field } from "@craiglington/sapling";
import { SLOGAN, TITLE } from "../../../constants";

export class HomeComponent extends Component {
  appTitle = new Field(`${TITLE}`);
  appSlogan = new Field(SLOGAN);

  constructor() {
    super({
      template: homeTemplate,
      styles: [homeStyles]
    });
  }

  override async connectedCallback() {
    await super.connectedCallback();

    const titleElement = this.getChild<HTMLHeadingElement>("#app-title");
    if (titleElement) {
      this.appTitle.bindElementProperty(titleElement, "innerText");
    }

    const sloganElement = this.getChild<HTMLParagraphElement>("#app-slogan");
    if (sloganElement) {
      this.appSlogan.bindElementProperty(sloganElement, "innerText");
    }

    const getStartedButton = this.getChild<HTMLButtonElement>("#get-started-button");
    if (getStartedButton) {
      getStartedButton.addEventListener("click", () => {
        Router.route("/sapling/getting-started");
      });
    }
  }
}
