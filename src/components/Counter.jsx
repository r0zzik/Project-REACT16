import React from 'react';

class Counter extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            count: 0
        };
    }

    increase = () => {
        this.setState({ count: this.state.count + 1 });
    };

    decrease = () => {
        this.setState({ count: this.state.count - 1 });
    };

    render() {
        return (
            <div>
                <p>Счётчик: {this.state.count}</p>
                <button onClick={this.increase}>Увеличить</button>
                <button onClick={this.decrease}>Уменьшить</button>
            </div>
        );
    }
}

export default Counter;