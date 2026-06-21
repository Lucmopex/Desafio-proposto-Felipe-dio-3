class Heroi{
    constructor(nome, idade,tipo) {
        this.nome = nome,
        this.idade = idade,
        this.tipo = tipo
    }
atacar() {
    let ataque;

        switch(this.tipo) {
        case'feiticeiro':ataque = 'magia';
            break;
        case'barbaro':ataque = 'espada';
            break;
        case'anão':ataque = 'machado';
            break;
        case'elfa':ataque = 'arco e flecha';
            break;
       } 

        console.log(`O ${this.tipo} atacou usando ${ataque}.`);
    } 
} 
const heroi1 = new Heroi ('Malakor', 123,'feiticeiro')
const heroi2 = new Heroi ('Valerius', 38,'barbaro')
const heroi3 = new Heroi ('Gimliur Barba-de-',180, 'anão')
const heroi4 = new Heroi ('Lysandra',273,'elfa');

heroi1.atacar();
heroi2.atacar();
heroi3.atacar();
heroi4.atacar();