import { NewsRepository } from "../repositories/NewsRepository";
import { Article } from "../models/Article";

export class NewsViewModel {
  private repository = new NewsRepository();

  async loadNews(limit: number): Promise<Article[]> {
    return await this.repository.getTopNews(limit);
  }

  async search(keyword: string): Promise<Article[]> {
    return await this.repository.searchNews(keyword);
  }
}