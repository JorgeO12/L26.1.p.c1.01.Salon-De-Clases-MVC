export default class Cl_vSalon {
    vista;
    btAceptar;
    lblEdadPromedio;
    lblNombreMayor;
    lblPorcenChicaMayor;
    constructor() {
        this.vista = document.getElementById("vSalon");
        this.btAceptar = document.getElementById("vSalon_btAceptar");
        this.lblEdadPromedio = document.getElementById("vSalon_lblEdadPromedio");
        this.lblNombreMayor = document.getElementById("vSalon_lblNombreMayor");
        this.lblPorcenChicaMayor = document.getElementById("vSalon_lblPorcenChicaMayor");
        this.mostrar();
    }
    reportar({ calculo }) {
        this.lblEdadPromedio.innerHTML = `${calculo.edadPromedio().toFixed(2)}`;
        this.lblNombreMayor.innerHTML = `${calculo.nombreMay()}`;
        this.lblPorcenChicaMayor.innerHTML = `${calculo.porcenMayorChicas().toFixed(2)}`;
    }
    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}
