export default class Cl_mEstudiante {
    _nombre;
    _edad;
    _sexo;
    constructor(nombre, edad, sexo) {
        this._nombre = nombre;
        this._edad = edad;
        this._sexo = sexo;
    }
    set nombre(value) {
        this._nombre = value;
    }
    get nombre() {
        return this._nombre;
    }
    set edad(value) {
        this._edad = value;
    }
    get edad() {
        return this._edad;
    }
    set sexo(value) {
        this._sexo = value;
    }
    get sexo() {
        return this._sexo;
    }
}
