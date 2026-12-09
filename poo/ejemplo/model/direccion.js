class Direccion {

    constructor(id, cod_postal, ciudad, municipio, provincia) {

        this.id = id;
        this.cod_postal = cod_postal;
        this.ciudad = ciudad;
        this.municipio = municipio;
        this.provincia = provincia;

    }

    toString() {

        return "ID: " + this.id + " Cod_postal: " + this.cod_postal + 
        " Ciudad: " + this.ciudad + " Municipio: " + this.municipio +
        " Provincia: " + this.provincia;

    }

}