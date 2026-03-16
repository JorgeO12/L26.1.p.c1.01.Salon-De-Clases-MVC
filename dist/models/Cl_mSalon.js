export default class Cl_mSalon {
    nombreMayor;
    chicasMayor;
    totalEdad;
    totalEstudiantes;
    totalChicas;
    edadMayor;
    constructor() {
        this.nombreMayor = '';
        this.chicasMayor = 0;
        this.totalEdad = 0;
        this.totalEstudiantes = 0;
        this.totalChicas = 0;
        this.edadMayor = 0;
    }
    procesar(estudiante) {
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
    edadPromedio() {
        return this.totalEdad / this.totalEstudiantes;
    }
    nombreMay() {
        return this.nombreMayor;
    }
    porcenMayorChicas() {
        return this.chicasMayor / this.totalChicas * 100;
    }
}
