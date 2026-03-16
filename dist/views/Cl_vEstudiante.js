export default class cl_vEstudiante {
    vista;
    inEdad;
    inNombre;
    inSexo;
    btAceptar;
    btCancelar;
    constructor() {
        this.vista = document.getElementById("vEstudiante");
        this.inEdad = document.getElementById("vEstudiante_inEdad");
        this.inNombre = document.getElementById("vEstudiante_inNombre");
        this.inSexo = document.getElementById("vEstudiante_inSexo");
        this.btAceptar = document.getElementById("vEstudiante_btAceptar");
        this.btCancelar = document.getElementById("vEstudiante_btCancelar");
        this.mostrar();
    }
    get edad() {
        return +this.inEdad.value;
    }
    get nombre() {
        return this.inNombre.value;
    }
    get sexo() {
        return this.inSexo.value;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
