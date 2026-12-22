import { Component } from "@craiglington/sapling";
import { DOCUMENTATION_SOURCE_CODE_URL, NPM_URL, SLOGAN, SOURCE_CODE_URL, SUPPORT_EMAIL, TITLE } from "../../../constants";
import styles from "./article.component.css?raw";
import template from "./article.component.html?raw";

export class ArticleComponent extends Component {
  constructor() {
    super({
      template: template,
      styles: [styles]
    });
  }

  override async connectedCallback() {
    await super.connectedCallback();

    // Insert all constants wherever they may be.
    const titleElements = this.getChildren(".article-app-title");
    titleElements?.forEach((element) => {
      element.innerHTML = TITLE;
    });

    const sloganElements = this.getChildren(".article-app-slogan");
    sloganElements?.forEach((element) => {
      element.innerHTML = SLOGAN;
    });
    
    const supportEmailElements = this.getChildren(".article-support-email");
    supportEmailElements?.forEach((element) => {
      element.innerHTML = SUPPORT_EMAIL;
    });

    const npmLinkElements = this.getChildren<HTMLAnchorElement>(".article-npm-link");
    npmLinkElements?.forEach((element) => {
      element.href = NPM_URL;
    });

    const sourceCodeLinkElements =
      this.getChildren<HTMLAnchorElement>(".article-source-code-link");
    sourceCodeLinkElements?.forEach((element) => {
      element.href = SOURCE_CODE_URL;
    });

    const documentationSourceCodeLinkElements = this.getChildren<HTMLAnchorElement>(
      ".article-documentation-source-code-link"
    );
    documentationSourceCodeLinkElements?.forEach((element) => {
      element.href = DOCUMENTATION_SOURCE_CODE_URL;
    });
  }
}
