import React from "react";
import ReactDOM from 'react-dom';

class Product extends React.Component {
    constructor(props) {
        super(props);
        this.state = { productItem: 'Beras'};
    }

    changeProduct = () => {
        this.setState({productItem: 'Minyak'});
    }

    render() {
        return (
            <div>
                <h3>Produk Pilihan:</h3>
                <p>{this.state.productItem}</p>
                <button onClick={this.changeProduct}></button>
            </div>
        );
    }
}

ReactDOM.render(<Product/>, document.getElementById('root'));