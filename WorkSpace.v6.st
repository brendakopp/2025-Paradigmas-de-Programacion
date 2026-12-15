estudio := EstudioCinematografico new.
estudio inicializar.

peli1:= Pelicula new.
peli1 codigo: 1.
peli1 fechaCreacion: Date today.
peli1 titulo: 'Batman Inicia'.
peli1 presupuestoAsignado: 100.00.
peli1 inicializarStaff.

peli2 := Pelicula new.
peli2 codigo: 2.
peli2 fechaCreacion: Date today.
peli2 titulo: 'Ford v Ferrari'.
peli2 presupuestoAsignado: 150.00.
peli2 inicializarStaff.

peli3 := Pelicula new.
peli3 codigo: 3.
peli3 fechaCreacion: Date today.
peli3 titulo: 'Odisea en el Espacio'.
peli3 presupuestoAsignado: 50.00.
peli3 inicializarStaff.

peli4 := Pelicula new.
peli4 codigo: 4.
peli4 fechaCreacion: Date today.
peli4 titulo: 'Fuera del circulo'.
peli4 presupuestoAsignado: 260.00.
peli4 inicializarStaff.

personal1 := Personal new.
personal1 nroDocumento: '41108586'.
personal1 apellido: 'Bolivar'.
personal1 nombre: 'Pedro'.
personal1 plus: 100.

personal2 := Personal new.
personal2 nroDocumento: '42106542'.
personal2 apellido: 'Carrasco'.
personal2 nombre: 'Juan'.
personal2 plus: 140.

actor1 := Actor new.
actor1 nroDocumento: '31152586'.
actor1 apellido: 'Castillo'.
actor1 nombre: 'Hernan'.
actor1 cachet: 1000.
actor1 nacionalidad: 'Argentino'.

actor2 := Actor new.
actor2 nroDocumento: '21104516'.
actor2 apellido: 'Caceres'.
actor2 nombre: 'Julian'.
actor2 cachet: 1500.
actor2 nacionalidad: 'Chileno'.

director1 := Director new.
director1 nroDocumento: '43126522'.
director1 apellido: 'De Luque'.
director1 nombre: 'Samuel'.
director1 porcentaje: 15.
director1 nacionalidad: 'Uruguayo'.

director2 := Director new.
director2 nroDocumento: '23153518'.
director2 apellido: 'Tarantino'.
director2 nombre: 'Quentin'.
director2 porcentaje: 33.
director2 nacionalidad: 'Estados Unidos'.

estudio staff add: personal1.
estudio staff add: personal2.
estudio staff add: actor1.
estudio staff add: actor2.
estudio staff add: director1.
estudio staff add: director2.

estudio peliculas add: peli1.
estudio peliculas add: peli2.
estudio peliculas add: peli3.
estudio peliculas add: peli4.

estudio menuPrincipal.
