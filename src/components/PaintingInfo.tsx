import { Component } from "react";

class PaintingInfo extends Component<{ painting: any }> {
  render() {
    const painting = this.props.painting;

    return (
      <div className="painting-info">
        <h2>{painting.title}</h2>
        <p><b>Автор:</b> {painting.author}</p>
        <p><b>Год создания:</b> {painting.year}</p>
        <p><b>Размер:</b> {painting.size}</p>
        <p><b>Местонахождение:</b> {painting.location}</p>
      </div>
    );
  }
}

export default PaintingInfo;
