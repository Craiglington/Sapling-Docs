import { Component, Router } from "@craiglington/sapling";
import { CodeBlockComponent } from "./components/common/code-block/code-block.component";
import { CodeSnippetComponent } from "./components/common/code-snippet/code-snippet.component";
import { DividerComponent } from "./components/common/divider/divider.component";
import { DropdownMenuComponent } from "./components/common/dropdown-menu/dropdown-menu.component";
import { IconComponent } from "./components/common/icon/icon.component";
import { MenuComponent } from "./components/common/menu/menu.component";
import { RouterLinkComponent } from "./components/common/router-link/router-link.component";
import { SideNavComponent } from "./components/common/side-nav/side-nav.component";
import { TooltipComponent } from "./components/common/tooltip/tooltip.component";
import { FooterComponent } from "./components/footer/footer.component";
import { HeaderComponent } from "./components/header/header.component";
import { MainComponent } from "./components/main/main.component";
import { HomeComponent } from "./components/routes/home/home.component";
import { ComponentComponent } from "./components/routes/sapling/component/component.component";
import { GettingStartedComponent } from "./components/routes/sapling/getting-started/getting-started.component";
import styles from "./styles.css?raw";

Component.init({
  globalStyles: [styles],
  components: [
    {
      name: "app-main",
      constructor: MainComponent
    },
    {
      name: "app-home",
      constructor: HomeComponent
    },
    {
      name: "app-getting-started",
      constructor: GettingStartedComponent
    },
    {
      name: "app-component",
      constructor: ComponentComponent
    },
    {
      name: "app-code-block",
      constructor: CodeBlockComponent
    },
    {
      name: "app-code-snippet",
      constructor: CodeSnippetComponent
    },
    {
      name: "app-divider",
      constructor: DividerComponent
    },
    {
      name: "app-dropdown-menu",
      constructor: DropdownMenuComponent
    },
    {
      name: "app-icon",
      constructor: IconComponent
    },
    {
      name: "app-menu",
      constructor: MenuComponent
    },
    {
      name: "app-router-link",
      constructor: RouterLinkComponent
    },
    {
      name: "app-side-nav",
      constructor: SideNavComponent
    },
    {
      name: "app-tooltip",
      constructor: TooltipComponent
    },
    {
      name: "app-footer",
      constructor: FooterComponent
    },
    {
      name: "app-header",
      constructor: HeaderComponent
    }
  ]
});

Router.init([
  {
    path: new RegExp(/^\/sapling\/?$/),
    component: HomeComponent
  },
  {
    path: new RegExp(/^\/sapling\/getting-started\/?$/),
    component: GettingStartedComponent
  },
  {
    path: new RegExp(/^\/sapling\/component\/?$/),
    component: ComponentComponent
  }
], "/sapling");
