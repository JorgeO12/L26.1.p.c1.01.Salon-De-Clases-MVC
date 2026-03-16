import Cl_mEstudiante from "./Cl_mEstudiante";

export default class Cl_mSalon {
    private nombreMayor: string;
    private chicasMayor: number;
    private totalEdad: number;
    private totalEstudiantes: number;
    private totalChicas: number;
    private edadMayor: number;

    constructor() {
        this.nombreMayor = '';
        this.chicasMayor = 0;
        this.totalEdad = 0;
        this.totalEstudiantes = 0;
        this.totalChicas = 0;
        this.edadMayor = 0;
    }

    procesar(estudiante: Cl_mEstudiante): void {
        this.totalEdad += estudiante.edad;
        this.totalEstudiantes++;

    

    if (estudiante.edad > this.edadMayor) {
        this.edadMayor = estudiante.edad;
        this.nombreMayor = estudiante.nombre;

        }

    if (estudiante.sexo == 'F') {
        this.totalChicas++;
        if (estudiante.edad >= 18)
            this.chicasMayor++;
}

    }

edadPromedio(): number {
    return this.totalEdad / this.totalEstudiantes;
}

nombreMay(): string {
    return this.nombreMayor;
}

porcenMayorChicas(): number {
    return this.chicasMayor / this.totalChicas * 100 
}

}







