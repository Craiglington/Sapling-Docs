import { Component, Router, Field } from "@craiglington/sapling";
import type { IconComponent } from "../common/icon/icon.component";
import { TooltipComponent } from "../common/tooltip/tooltip.component";
import headerStyles from "./header.component.css?raw";
import headerTemplate from "./header.component.html?raw";
import { StateService, type Theme } from "../../services/state.service";

export class HeaderComponent extends Component {
  theme: Field<Theme> = new Field("dark");

  constructor() {
    super({
      template: headerTemplate,
      styles: [headerStyles]
    });

    StateService.subscribe("theme", (value) => {
      this.theme.value = value;
    });
  }

  override async connectedCallback() {
    await super.connectedCallback();

    const menuButton = this.getChild<HTMLButtonElement>("#menu-button");
    if (menuButton) {
      // Set click listener
      menuButton.addEventListener("click", () => {
        StateService.dispatchWithCallback("showNav", (value) => !value);
      });
    }

    const homeButton = this.getChild<HTMLButtonElement>("#home-button");
    if (homeButton) {
      // Set click listener
      homeButton.addEventListener("click", () => {
        Router.route("/");
      });
    }

    const searchButton = this.getChild<HTMLButtonElement>("#search-button");
    if (searchButton) {
      // Set click listener
    }

    const themeButton = this.getChild<HTMLButtonElement>("#theme-button");
    if (themeButton) {
      // Set click listener
      themeButton.addEventListener("click", () => {
        StateService.dispatchWithCallback("theme", (theme) =>
          theme === "dark" ? "light" : "dark"
        );
      });

      // Set icon
      const icon = themeButton.querySelector<IconComponent>("app-icon");
      if (icon) {
        this.theme.bindElementPropertyWith(icon, "icon", (theme) =>
          theme === "dark" ? "light_mode" : "dark_mode"
        );
      }

      // Set tooltip
      const themeTooltip = this.getChild<TooltipComponent>("#theme-tooltip");
      if (themeTooltip) {
        this.theme.bindElementAttributeWith(themeTooltip, "tooltip", (theme) =>
          theme === "dark" ? "Light Mode" : "Dark Mode"
        );
      }
    }
  }
}
