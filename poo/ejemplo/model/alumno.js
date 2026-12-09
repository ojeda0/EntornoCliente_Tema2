class Alumno {

    constructor(dni, nombre, apellidos, fecha_nac, direccion) {

        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.fecha_nac = fecha_nac;
        this.direccion = direccion;

    }

    getEdad() {

        const hoy = new Date();
        const nacimiento = new Date(this.fecha_nac);

        return hoy.getFullYear() - nacimiento.getFullYear();

    }

    getIniciales() {

        return this.nombre.charAt(0) + this.apellidos.charAt(0);

    }

}