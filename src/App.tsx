import { Component } from "react";
import Gallery from "./components/Gallery";
import PaintingInfo from "./components/PaintingInfo";
import "./App.css";

class App extends Component {
  state = {
    paintings: [],
    selectedPainting: null as any
  };

  componentDidMount() {
    fetch("/paintings.json")
      .then(response => response.json())
      .then(data => {
        this.setState({
          paintings: data,
          selectedPainting: data[0]
        });
      })
      .catch(error => console.log(error));
  }

  selectPainting = (painting: any) => {
    this.setState({ selectedPainting: painting });
  };

  render() {
    const painting = this.state.selectedPainting;

    return (
      <div className="container">
        <h1>Картинная галерея</h1>

        {painting && (
          <div className="main-content">
            <PaintingInfo painting={painting} />

            <div className="main-image">
              <img src={painting.image} alt={painting.title} />
            </div>
          </div>
        )}

        <Gallery
          paintings={this.state.paintings}
          onSelect={this.selectPainting}
        />
      </div>
    );
  }
}

export default App;
