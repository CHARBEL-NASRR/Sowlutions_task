import { GNewsService } from "../api/GNewsService";
import { Article } from "../models/Article";

export class NewsRepository {
  private service = new GNewsService();

  async getTopNews(limit: number): Promise<Article[]> {
    const data = await this.service.fetchTopNews(limit);
    return data.map((item: any) => new Article(item));
  }

  async searchNews(keyword: string): Promise<Article[]> {
    const data = await this.service.searchByKeyword(keyword);
    return data.map((item: any) => new Article(item));
  }

  findByTitle(articles: Article[], title: string): Article | undefined {
    return articles.find(a =>
      a.title.toLowerCase().includes(title.toLowerCase())
    );
  }

  findByAuthor(articles: Article[], author: string): Article[] {
    return articles.filter(a =>
      a.source?.toLowerCase().includes(author.toLowerCase())
    );
  }
}