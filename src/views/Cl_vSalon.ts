import Cl_mEstudiante from "../models/Cl_mEstudiante.js";
import Cl_mSalon from "../models/Cl_mSalon.js";

export default class Cl_vSalon {
    vista: HTMLElement;
    btAceptar: HTMLButtonElement;
    lblEdadPromedio: HTMLElement;
    lblNombreMayor: HTMLElement;
    lblPorcenChicaMayor: HTMLElement;

    constructor() {
        this.vista = document.getElementById("vSalon") as HTMLElement;
        this.btAceptar = document.getElementById("vSalon_btAceptar") as HTMLButtonElement;
        this.lblEdadPromedio = document.getElementById("vSalon_lblEdadPromedio") as HTMLElement;
        this.lblNombreMayor = document.getElementById("vSalon_lblNombreMayor") as HTMLElement;
        this.lblPorcenChicaMayor = document.getElementById("vSalon_lblPorcenChicaMayor") as HTMLElement;
        this.mostrar();
    }
    reportar({ calculo }: { calculo: Cl_mSalon, estudiante: Cl_mEstudiante }) {
        this.lblEdadPromedio!.innerHTML = `${calculo.edadPromedio().toFixed(2)}`;
        this.lblNombreMayor!.innerHTML = `${calculo.nombreMay()}`;
        this.lblPorcenChicaMayor!.innerHTML = `${calculo.porcenMayorChicas().toFixed(2)}`;
    }

    mostrar() {
        this.vista.hidden = false;
    }
    ocultar() {
        this.vista.hidden = true;
    }
}