export class Article {
  title: string;
  description: string;
  image: string;
  url: string;
  publishedAt: string;
  source: string;

  constructor(data: any) {
    this.title = data.title;
    this.description = data.description;
    this.image = data.image;
    this.url = data.url;
    this.publishedAt = data.publishedAt;
    this.source = data.source?.name;
  }
}