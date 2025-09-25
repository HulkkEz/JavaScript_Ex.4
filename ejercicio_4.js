const pacientes = [
  { nombre: "Micaela", edad: 18, sexo: "F", domicilio: { calle: "Av. A", numero: 123, ciudad: "Lima" }, telefono: "111-111", essalud: true },
  { nombre: "Arancibia", edad: 19, sexo: "M", domicilio: { calle: "Jr. B", numero: 456, ciudad: "Trujillo" }, telefono: "222-222", essalud: false },
  { nombre: "Fabricio", edad: 20, sexo: "M", domicilio: { calle: "Av. C", numero: 789, ciudad: "Piura" }, telefono: "333-333", essalud: true }
];

function listarPacientes() {
  return pacientes.map(p => p.nombre);
}

function porcentajePorEdad() {
  let total = pacientes.length;
  let ninos = pacientes.filter(p => p.edad <= 13).length;
  let jovenes = pacientes.filter(p => p.edad > 13 && p.edad < 30).length;
  let adultos = pacientes.filter(p => p.edad >= 30).length;
  return {
    niños: (ninos / total * 100).toFixed(1) + "%",
    jóvenes: (jovenes / total * 100).toFixed(1) + "%",
    adultos: (adultos / total * 100).toFixed(1) + "%"
  };
}

function porcentajePorSexo() {
  let total = pacientes.length;
  let hombres = pacientes.filter(p => p.sexo === "M").length;
  let mujeres = pacientes.filter(p => p.sexo === "F").length;
  return {
    hombres: (hombres / total * 100).toFixed(1) + "%",
    mujeres: (mujeres / total * 100).toFixed(1) + "%"
  };
}

function buscarPaciente(nombre) {
  return pacientes.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());
}

function porcentajeEsSalud() {
  let total = pacientes.length;
  let conEsSalud = pacientes.filter(p => p.essalud).length;
  return (conEsSalud / total * 100).toFixed(1) + "%";
}
