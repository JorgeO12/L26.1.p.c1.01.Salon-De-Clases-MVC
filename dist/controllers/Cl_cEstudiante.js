import Cl_mEstudiante from "../models/Cl_mEstudiante.js";
import Cl_vEstudiante from "../views/Cl_vEstudiante.js";
export default class Cl_cEstudiante {
    vista = new Cl_vEstudiante();
    callback;
    constructor({ callback }) {
        this.callback = callback;
        this.vista.btAceptar.onclick = () => this.btAceptarOnClick();
        this.vista.btCancelar.onclick = () => this.btCancelarOnClick();
    }
    btCancelarOnClick() {
        this.callback(null);
        this.vista.ocultar();
    }
    btAceptarOnClick() {
        this.callback(new Cl_mEstudiante(this.vista.nombre, this.vista.edad, this.vista.sexo));
        this.vista.ocultar();
    }
}
