
// Hello world!
//
//
//Criando a classe heroi
class Heroi {
    constructor (nome, idade, tipo){
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
    }
atacar(){

    let ataque = "";

    if(this.tipo === "mago"){
        ataque = "magia";
    } else if (this.tipo === "guerreiro"){
        ataque = "espada";
    } else if (this.tipo === "monge"){
        ataque = "artes marciais";
    } else if (this.tipo === "ninja"){
        ataque = "shuriken"
    }
    // mensagem do tipo do heroi e ataque que irá executar
   console.log(`O ${this.tipo} atacou usando ${ataque}`)
}

}
//criando um heroi de cada classe
const jonas = new Heroi ("jonas", 25, "mago");
const lucas = new Heroi ("lucas", 27, "monge");
const matheus = new Heroi("matheus", 24 , "guerreiro");
const brenda = new Heroi ("brenda", 44, "ninja")

function atacarHRS(...herois){
     herois.forEach (h => h.atacar());
}
//Chamando ataque dos herois
atacarHRS(jonas, matheus, lucas, brenda);