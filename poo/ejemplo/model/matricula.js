class Matricula {

    constructor(alumno, asignatura, nota_trim1, nota_trim2, nota_trim3) {

        this.alumno = alumno;
        this.asignatura = asignatura;
        this.nota_trim1 = nota_trim1;
        this.nota_trim2 = nota_trim2;
        this.nota_trim3 = nota_trim3;

    }

    getNotaMedia() {

        return (this.nota_trim1 + this.nota_trim2 + this.nota_trim3) / 3;

    }

}