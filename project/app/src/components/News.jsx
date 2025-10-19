import React, { Component } from 'react';
import Newsitems from './Newsitems';
import PropTypes from 'prop-types';

export default class News extends Component {
  static defaultProps = {
    country: 'us',
    pageSize: 9,
    category: 'business',
  };

  static propTypes = {
    country: PropTypes.string.isRequired,
    pageSize: PropTypes.number.isRequired,
    category: PropTypes.string.isRequired,
  };

  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      page: 0,
      loading:false,
      totalResults: 0,
    };
  }

  asynccomponentDidMount() {
    this.fetchArticles(this.state.page);
   
  }

  fetchArticles = async (page) => {
    try {
      const url = `https://newsapi.org/v2/top-headlines?country=${this.props.country}&category=${this.props.category}&apiKey=71ea0404207d4b4bb49c575b310424ba&page=${page}&pageSize=${this.props.pageSize}`;
      this.setState({loading:true})
      const response = await fetch(url);
      const parsed = await response.json();
      this.setState({

        articles: parsed.articles,
        page,
        totalResults: parsed.totalResults,
        
      });
    } catch (error) {
      console.error('Error fetching news:', error);
    }
  };

  next = () => {
    const totalPages = Math.ceil(this.state.totalResults / this.props.pageSize);
    if (this.state.page < totalPages) {
      this.fetchArticles(this.state.page + 1);
    }
  };

  prev = () => {
    if (this.state.page > 1) {
      this.fetchArticles(this.state.page - 1);
    }
  };

  render() {
    const totalPages = Math.ceil(this.state.totalResults / this.props.pageSize);

    return (
      <>
        <h3 className="text-center text-danger my-4">LIVE NEWS</h3>
        <div className="container">
          <div className="row">
            {this.state.articles.length > 0 ? (
              this.state.articles.map((element) => (
                <div className="col-md-4 mb-4" key={element.url}>
                  <Newsitems
                    title={element.title}
                    author={element.author}
                    date={element.publishedAt}
                    description={element.description}
                    img={element.urlToImage}
                    url={element.url}
                    source={element.source.name}
                  />
                </div>
              ))
            ) : (
              <p className="text-center text-muted">Loading or no articles found.</p>
            )}
          </div>

          <div className="d-flex justify-content-between align-items-center my-4">
            <button
              className="btn btn-danger"
              onClick={this.prev}
              disabled={this.state.page <= 1}
            >
              &laquo; Prev
            </button>
            <span className="text-muted">Page {this.state.page} of {totalPages}</span>
            <button
              className="btn btn-danger"
              onClick={this.next}
              disabled={this.state.page >= totalPages}
            >
              Next &raquo;
            </button>
          </div>
        </div>
      </>
    );
  }
}
