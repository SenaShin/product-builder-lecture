class LottoBall extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
    }

    connectedCallback() {
        const number = this.getAttribute('number');
        let color = 'var(--grey)';
        if (number <= 10) {
            color = 'var(--yellow)';
        } else if (number <= 20) {
            color = 'var(--blue)';
        } else if (number <= 30) {
            color = 'var(--red)';
        } else if (number <= 40) {
            color = 'var(--green)';
        }

        this.shadowRoot.innerHTML = `
            <style>
                :host {
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    width: 50px;
                    height: 50px;
                    border-radius: 50%;
                    background-color: ${color};
                    color: white;
                    font-size: 20px;
                    font-weight: bold;
                }
            </style>
            <div>${number}</div>
        `;
    }
}

customElements.define('lotto-ball', LottoBall);

class LottoMachine extends HTMLElement {
    constructor() {
        super();
        this.attachShadow({ mode: 'open' });
        this.numbers = [];
    }

    connectedCallback() {
        this.render();
        this.shadowRoot.querySelector('button').addEventListener('click', () => this.generateNumbers());
        this.generateNumbers();
    }

    generateNumbers() {
        const newNumbers = new Set();
        while (newNumbers.size < 6) {
            newNumbers.add(Math.floor(Math.random() * 45) + 1);
        }
        this.numbers = [...newNumbers];
        this.render();
    }

    render() {
        this.shadowRoot.innerHTML = `
            <style>
                .ball-container {
                    display: flex;
                    gap: 10px;
                    margin-bottom: 20px;
                }
                button {
                    padding: 10px 20px;
                    border: none;
                    border-radius: 5px;
                    background-color: var(--blue);
                    color: #fff;
                    font-size: 16px;
                    cursor: pointer;
                    transition: background-color 0.3s;
                }

                button:hover {
                    background-color: #2b6fdd;
                }
            </style>
            <div class="ball-container">
                ${this.numbers.map(num => `<lotto-ball number="${num}"></lotto-ball>`).join('')}
            </div>
            <button>Generate Numbers</button>
        `;
         this.shadowRoot.querySelector('button').addEventListener('click', () => this.generateNumbers());
    }
}

customElements.define('lotto-machine', LottoMachine);
