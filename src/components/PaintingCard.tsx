import { Component } from "react";

class PaintingCard extends Component<{
  painting: any;
  onSelect: (painting: any) => void;
}> {
  render() {
    const painting = this.props.painting;

    return (
      <div
        className="painting-card"
        onClick={() => this.props.onSelect(painting)}
      >
        <img src={painting.image} alt={painting.title} />
      </div>
    );
  }
}

export default PaintingCard;
