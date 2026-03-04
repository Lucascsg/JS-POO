import { automovel } from "./auto.js";

class Car extends automovel {

    constructor(marca) {
        super(marca)
    }


        comprar () {

            this.setModelo("Audi RS7")
            this.setMarca("Audi")
            this.setAno("2026")

            return "Seu Modelo: ", +this.getModelo()+ "A marca Sera: "+ this.getMarca() + "O ano é: "+ this.getAno()
        }
}

class Principal {
    main(){
        const auto = new Car()
    }
}

const auto = new Car()

console.log (auto.comprar())

