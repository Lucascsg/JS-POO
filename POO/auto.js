export class automovel {

    #marca
    #modelos
    #ano

    constructor(marca, modelos, ano) {
        this.#marca = marca
        this.#modelos = modelos
        this.#ano = ano
    }

    getMarca(){
        return this.#marca
    }

    setMarca(){
        this.#marca = marca
    }

     getModelos(){
        return this.#modelos
    }

    setmMdelos(){
        this.#modelos = modelos
    }

     getAno(){
        return this.#ano
    }

    setAno(){
        this.#ano = ano
    }



}