import axios from "axios";

export class GNewsService {
  private baseUrl = "https://gnews.io/api/v4";
  private apiKey = "669ba7760e2dd8968407cb9dfe992701";

  async fetchTopNews(limit: number) {
    const response = await axios.get(
      `${this.baseUrl}/top-headlines?lang=en&max=${limit}&apikey=${this.apiKey}`
    );
    return response.data.articles;
  }

  async searchByKeyword(keyword: string) {
    const response = await axios.get(
      `${this.baseUrl}/search?q=${keyword}&lang=en&apikey=${this.apiKey}`
    );
    return response.data.articles;
  }
}