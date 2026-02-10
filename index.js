class Heroi {
    constructor (tipo, idade, ataque) {
        this.tipo = tipo;
        this.idade = idade;
        this.ataque = ataque;
    }

    atacar() {
        console.log(`o ${this.tipo} atacou usando ${this.ataque}`);
    }
}

let guerreiro = new Heroi("Guerreiro", 25, "Espada");
guerreiro.atacar();

let arqueiro = new Heroi("Arqueiro", 22, "Arco e Flecha");
arqueiro.atacar();

let mago = new Heroi("Mago", 30, "Magia");
mago.atacar();