// Procesar estos registros de estudiantes para determinar: 
// a. la edad promedio, b. el nombre del estudiante con mayor edad, 
// c. el porcentaje de chicas que son mayor de edad. 
// El dato sexo es una letra F o M
//Requerimientos:
//R.a: La edad promedio
//R.b: El nombre del estudiante con mayor edad
//R.c: El porcentaje de chicas que son mayor de edad
//Datos:  
//Luis (16), Ana (19), José (20) y Carmen (18)

import Cl_mSalon from "../models/Cl_mSalon.js";
import Cl_vSalon from "../views/Cl_vSalon.js";
import Cl_cEstudiante from "./Cl_cEstudiante.js";

export default class Cl_cSalon {
    private mSalon: Cl_mSalon = new Cl_mSalon();
    private vSalon: Cl_vSalon = new Cl_vSalon();

    constructor(){
    this.vSalon.btAceptar.onclick = () => this.procesar();
    }

    procesar() {
        new Cl_cEstudiante({
            callback: (estudiante) => {
                if (estudiante !== null) {
                    this.mSalon.procesar(estudiante);
                    this.vSalon.reportar({calculo: this.mSalon, estudiante: estudiante});
                }
            }
        });
    } 
    
    }
    

    