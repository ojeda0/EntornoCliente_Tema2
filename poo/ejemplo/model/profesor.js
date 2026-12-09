class Profesor {

    constructor(dni, nombre, apellidos, telefono, salarioBruto) {

        this.dni = dni;
        this.nombre = nombre;
        this.apellidos = apellidos;
        this.telefono = telefono;
        this.salarioBruto = salarioBruto;

    }

    getSalarioNeto(irpf) {

        return this.salarioBruto - (this.salarioBruto * parseFloat(irpf) / 100);

    }

}