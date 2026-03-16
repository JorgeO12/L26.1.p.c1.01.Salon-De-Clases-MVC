export default class cl_vEstudiante {
    vista: HTMLElement;
    inEdad: HTMLInputElement;
    inNombre: HTMLInputElement;
    inSexo: HTMLInputElement;
    btAceptar: HTMLButtonElement;
    btCancelar: HTMLButtonElement;

    constructor() {
        this.vista = document.getElementById("vEstudiante") as HTMLElement;
        this.inEdad = document.getElementById("vEstudiante_inEdad") as HTMLInputElement;
        this.inNombre = document.getElementById("vEstudiante_inNombre") as HTMLInputElement;
        this.inSexo = document.getElementById("vEstudiante_inSexo") as HTMLInputElement;
        this.btAceptar = document.getElementById("vEstudiante_btAceptar") as HTMLButtonElement;
        this.btCancelar = document.getElementById("vEstudiante_btCancelar") as HTMLButtonElement;
        this.mostrar();
    }

get edad (): number {
    return +this.inEdad.value;
}
get nombre (): string {
    return this.inNombre.value;
}
get sexo (): string {
    return this.inSexo.value;
}

mostrar() {
    this.vista.hidden = false;
}

ocultar() {
    this.vista.hidden = true;
}

}

