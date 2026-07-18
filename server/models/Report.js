class Report {
  constructor({ url, crawledWith, extractors, analyzers, score, recommendations, generatedAt }) {
    this.url = url;
    this.crawledWith = crawledWith;
    this.extractors = extractors;
    this.analyzers = analyzers;
    this.score = score;
    this.recommendations = recommendations;
    this.generatedAt = generatedAt || new Date();
  }

  toJSON() {
    return {
      url: this.url,
      crawledWith: this.crawledWith,
      extractors: this.extractors,
      analyzers: this.analyzers,
      score: this.score,
      recommendations: this.recommendations,
      generatedAt: this.generatedAt,
    };
  }
}

module.exports = Report;
