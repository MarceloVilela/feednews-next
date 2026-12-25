import { JSDOM } from "jsdom";
import { ISource, IResponseHomeDTO } from ".";

class Cr1t1 implements ISource {
  getOriginUrl(): string {
    return atob("aHR0cHM6Ly9jcml0aWNhbGhpdHMuY29tLmJyLw==");
  }

  async getHome(): Promise<IResponseHomeDTO> {
    const url = this.getOriginUrl();
    const response = await JSDOM.fromURL(`${url}`);
    const { document } = response.window;

    const replaceSpaces = (text: string) => {
      return text
        .replace(/\n|\r|\t/g, "")
        .replace(/\n|\s{2,}/g, "")
        .replace(/\\n|\\r|\\t/g, "")
        .replace(/\s{2,}/g, "");
    };

    const getContent = (elPost: Element) => {
      return {
        link: elPost.querySelector("a")?.getAttribute("href"),
        title: replaceSpaces(
          String(elPost.querySelector("h3")?.textContent),
        ),
        thumb: elPost.querySelector("img")?.getAttribute("data-src"),
        created_at: replaceSpaces(
          String(elPost.querySelector("time")?.textContent),
        ),
      };
    };

    const postsData = [...document.querySelectorAll(".chl-linha, .chl-card")]
      .map((elPost) => getContent(elPost))
      .filter((elPost) => elPost.thumb && elPost.title != "undefined");

    return { posts: [...postsData] };
  }
}

export default new Cr1t1();
