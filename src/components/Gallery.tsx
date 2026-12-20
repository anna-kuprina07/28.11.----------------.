import { Component } from "react";
import PaintingCard from "./PaintingCard";

class Gallery extends Component<{
  paintings: any[];
  onSelect: (painting: any) => void;
}> {
  render() {
    return (
      <div className="gallery">
        {this.props.paintings.map(painting => (
          <PaintingCard
            key={painting.id}
            painting={painting}
            onSelect={this.props.onSelect}
          />
        ))}
      </div>
    );
  }
}

export default Gallery;
