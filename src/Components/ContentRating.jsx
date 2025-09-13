import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state = {
      likes: 0,
      dislikes: 0
    }
  }
  render() {
    return (
     <>
     <h1>Text Content Rating</h1>
     <div className="content-rating">
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum impedit ipsum expedita magni cum aut commodi quasi officia soluta quas, hic, saepe perferendis aspernatur minus quis perspiciatis, deleniti dolores. Dolor!</p>
      
      <div className="ratingbuttons">
        <button
          className="like-button"
          onClick={() => this.setState({ likes: this.state.likes + 1 })}
          >
            Like | <span className="like-count">{this.state.likes}</span>
        </button> 
        <button
          className="dislike-button"
          onClick={()=> this.setState({ dislikes: this.state.dislikes + 1})}
          >
          Dislikes | <span className="dislike-count">{this.state.dislikes}</span>
          </button>


     </div>
     </div>
     </>
    );
  }
}

export default ContentRating;