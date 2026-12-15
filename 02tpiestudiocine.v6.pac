| package |
package := Package name: '02tpiestudiocine.v5'.
package paxVersion: 1;
	basicComment: ''.

package classNames
	add: #Actor;
	add: #Director;
	add: #EstudioCinematografico;
	add: #MiembroStaff;
	add: #Pelicula;
	add: #Personal;
	yourself.

package binaryGlobalNames: (Set new
	yourself).

package globalAliases: (Set new
	yourself).

package setPrerequisites: #(
	'..\..\Dolphin Smalltalk 7\Core\Object Arts\Dolphin\Base\Dolphin'
	'..\..\Dolphin Smalltalk 7\Core\Object Arts\Dolphin\Base\Dolphin Legacy Date & Time'
	'..\..\Dolphin Smalltalk 7\Core\Object Arts\Dolphin\Base\Dolphin Message Box'
	'..\..\Dolphin Smalltalk 7\Core\Object Arts\Dolphin\MVP\Presenters\Prompters\Dolphin Prompter').

package!

"Class Definitions"!

Object subclass: #EstudioCinematografico
	instanceVariableNames: 'staff peliculas'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Object subclass: #MiembroStaff
	instanceVariableNames: 'nroDocumento nombre apellido'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

Object subclass: #Pelicula
	instanceVariableNames: 'codigo fechaCreacion titulo presupuestoAsignado presupuestoRemanente staffAsignado'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

MiembroStaff subclass: #Actor
	instanceVariableNames: 'cachet nacionalidad'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

MiembroStaff subclass: #Director
	instanceVariableNames: 'porcentaje nacionalidad'
	classVariableNames: ''
	poolDictionaries: ''
	classInstanceVariableNames: ''!

MiembroStaff subclass: #Personal
	instanceVariableNames: 'plus'
	classVariableNames: 'SueldoBasico'
	poolDictionaries: ''
	classInstanceVariableNames: ''!

"End of package definition"!

"Source Globals"!

"Classes"!

EstudioCinematografico guid: (GUID fromString: '{371282bf-128a-407c-9005-5d97c816c2a8}')!

EstudioCinematografico comment: ''!

!EstudioCinematografico categoriesForClass!Kernel-Objects! !

!EstudioCinematografico methodsFor!

altaMiembroStaff
|opcion miembro|

[opcion := Prompter prompt: 'Quiere dar de alta un actor (1), un director (2), o un miembro de un personal (3).'.
(opcion = '1') | (opcion = '2')  | (opcion = '3')
]whileFalse.


opcion = '1'  ifTrue:[miembro := Actor new.].
opcion = '2' ifTrue:[miembro := Director new.]. 
opcion = '3' ifTrue:[miembro := Personal new.].

miembro cargarDatos.
staff add: miembro.

^miembro.!

altaPelicula
|pelicula dni miembro presupuesto opcion opcion2 costo|
pelicula := Pelicula new.
pelicula inicializarStaff.
pelicula cargarDatos.

	
[opcion := Prompter prompt: 'Quiere dar de alta un miembro S/N'.
(opcion = 'S') | (opcion = 'N')  
]whileFalse.
[ (opcion = 'S') ifTrue:[
	miembro := self buscarOCrearStaff.
	(miembro class = Director) ifTrue: [ costo :=miembro calcularCosto: pelicula presupuestoAsignado]
	ifFalse: [ costo :=miembro calcularCosto].
	(costo <= pelicula calcularPresupuestoRemanente) ifTrue: [
	pelicula staffAsignado: miembro.] ifFalse: [MessageBox notify: 'No se puede agregar al miembro, presupuesto maximo alcanzado' ].].

	[opcion := Prompter prompt: 'Quiere dar de alta un miembro S/N'.
	(opcion = 'S') | (opcion = 'N')  
	]whileFalse.
	(opcion = 'S')
	]whileTrue.

peliculas add: pelicula.






!

buscarOCrearStaff
|dni miembro|

dni :=  Prompter prompt: 'Ingrese el DNI del miembro que desea buscar'.
miembro := staff detect: [:x | x nroDocumento = dni] ifNone: [nil].
miembro isNil ifTrue: [ miembro := self altaMiembroStaff ].
^miembro.!

inicializar
staff := OrderedCollection new.
peliculas := OrderedCollection new.
Personal SueldoBasico: (Prompter prompt: 'Ingrese el sueldo básico del personal') asNumber.
!

listadoPeliculas
|recientes ordenada|
recientes := peliculas select:[:x | ((Date today) subtractDate:  x fechaCreacion) <= 30].	
ordenada := recientes asSortedCollection: [:a :b | a fechaCreacion >= b fechaCreacion].
Transcript clear.				
ordenada do: [:pelicula | 
Transcript show: 'Fecha de Creación ', pelicula fechaCreacion printString ; cr.
Transcript show: 'Codigo ',pelicula codigo printString ;cr.
Transcript show: 'Titulo ', pelicula titulo printString ; cr.
Transcript show: 'Presupuesto Asignado ', pelicula presupuestoAsignado printString ; cr.
Transcript show: 'Presupuesto Remanente ', (pelicula calcularPresupuestoRemanente) asFloat truncated printString ; cr.
pelicula staffAsignado do: [:miembro | 
Transcript show: 'Miembro ', miembro class printString ; cr.
Transcript show: 'Nombre ', miembro nombre printString ; cr.
Transcript show: 'Apellido ', miembro apellido printString ; cr.
(miembro class = Director) ifTrue: [
Transcript show: 'Salario ', (miembro calcularCosto:  (pelicula presupuestoAsignado)) asFloat truncated printString; cr;cr.]
ifFalse: [
Transcript show: 'Salario ', miembro calcularCosto printString ; cr;cr.]]
].
^ordenada.!

menuPrincipal
| op |
op := 5.
[ op = 0 ] whileFalse: [
MessageBox notify: 'MENU:
1- Alta Pelicula
2- Alta Miembro
3- Listado Pelicula
0- Salir'.
op:= (Prompter prompt:'Ingrese opción:') asNumber.
( op = 1 ) ifTrue:[ self altaPelicula ].
( op = 2 ) ifTrue:[ self altaMiembroStaff].
( op = 3 ) ifTrue: [ self listadoPeliculas ]].!

peliculas
^peliculas.!

peliculas: unaColeccion
peliculas:= unaColeccion.!

staff
^staff.!

staff: unaColeccion
staff := unaColeccion.! !

!EstudioCinematografico categoriesForMethods!
altaMiembroStaff!public! !
altaPelicula!public! !
buscarOCrearStaff!public! !
inicializar!public! !
listadoPeliculas!public! !
menuPrincipal!public! !
peliculas!public! !
peliculas:!public! !
staff!public! !
staff:!public! !
!

MiembroStaff guid: (GUID fromString: '{c282e5eb-ba85-4345-917d-08b290100440}')!

MiembroStaff comment: ''!

!MiembroStaff categoriesForClass!Kernel-Objects! !

!MiembroStaff methodsFor!

apellido
^apellido.!

apellido: unString
apellido := unString.!

cargarDatos
nombre:= Prompter prompt: 'Ingrese el nombre '.
apellido:= Prompter prompt: 'Ingrese el apellido: '.
nroDocumento := Prompter prompt: 'Ingrese el numero de documento '.


!

nombre
^nombre.!

nombre: unString
nombre := unString.!

nroDocumento
^nroDocumento.!

nroDocumento: unString
nroDocumento := unString.
! !

!MiembroStaff categoriesForMethods!
apellido!public! !
apellido:!public! !
cargarDatos!public! !
nombre!public! !
nombre:!public! !
nroDocumento!public! !
nroDocumento:!public! !
!

Pelicula guid: (GUID fromString: '{3c22050d-0451-490e-af8b-1d9c1d4ff02e}')!

Pelicula comment: ''!

!Pelicula categoriesForClass!Kernel-Objects! !

!Pelicula methodsFor!

calcularPresupuestoRemanente
|acum|
acum := 0.
staffAsignado do: [:x | (x class=Director) ifTrue: [acum := acum + (x calcularCosto:presupuestoAsignado)] ifFalse: [acum := acum + (x calcularCosto)]].
^(presupuestoAsignado - acum).
!

cargarDatos
codigo := Prompter prompt: 'Ingrese un codigo de pelicula'.
fechaCreacion := Prompter prompt: 'Ingrese la fecha de pelicula'.
fechaCreacion := Date fromString: fechaCreacion.
presupuestoAsignado := (Prompter prompt: 'Ingrese el presupuesto de pelicula' ) asNumber.
titulo := Prompter prompt: 'Ingrese el titulo de pelicula'.
!

codigo
^codigo.!

codigo: unString
codigo := unString.!

fechaCreacion
^fechaCreacion.!

fechaCreacion: unDate
fechaCreacion := unDate.!

inicializarStaff
staffAsignado:= OrderedCollection new.
!

presupuestoAsignado
^presupuestoAsignado.!

presupuestoAsignado: unFloat
presupuestoAsignado := unFloat.!

staffAsignado
^staffAsignado.

!

staffAsignado: unMiembroStaff
staffAsignado add: unMiembroStaff.

!

titulo
^titulo.!

titulo: unString
titulo := unString.! !

!Pelicula categoriesForMethods!
calcularPresupuestoRemanente!public! !
cargarDatos!public! !
codigo!public! !
codigo:!public! !
fechaCreacion!public! !
fechaCreacion:!public! !
inicializarStaff!public! !
presupuestoAsignado!public! !
presupuestoAsignado:!public! !
staffAsignado!public! !
staffAsignado:!public! !
titulo!public! !
titulo:!public! !
!

Actor guid: (GUID fromString: '{9339d8fe-cbbc-4a4c-83be-ff2906c1824c}')!

Actor comment: ''!

!Actor categoriesForClass!Kernel-Objects! !

!Actor methodsFor!

cachet
^cachet.!

cachet: unNumero
cachet := unNumero.!

calcularCosto
^cachet.!

cargarDatos
super cargarDatos.
cachet := (Prompter prompt: 'Ingrese el cachet' ) asNumber.
nacionalidad := Prompter prompt: 'Ingrese la nacionalidad'!

nacionalidad
^nacionalidad.!

nacionalidad: unString
nacionalidad := unString.! !

!Actor categoriesForMethods!
cachet!public! !
cachet:!public! !
calcularCosto!public! !
cargarDatos!public! !
nacionalidad!public! !
nacionalidad:!public! !
!

Director guid: (GUID fromString: '{0099ce1e-faa9-404e-8696-b5e0dc363636}')!

Director comment: ''!

!Director categoriesForClass!Kernel-Objects! !

!Director methodsFor!

calcularCosto: unNumero
^(unNumero * (porcentaje/100)).!

cargarDatos
super cargarDatos.
nacionalidad := Prompter prompt: 'Ingrese la nacionalidad'.
porcentaje := (Prompter prompt: 'Ingrese el porcentaje') asNumber.!

nacionalidad
^nacionalidad.!

nacionalidad: unString
nacionalidad := unString.!

porcentaje
^porcentaje.!

porcentaje: unFloat
porcentaje := unFloat.! !

!Director categoriesForMethods!
calcularCosto:!public! !
cargarDatos!public! !
nacionalidad!public! !
nacionalidad:!public! !
porcentaje!public! !
porcentaje:!public! !
!

Personal guid: (GUID fromString: '{a2316197-5b5f-4db7-b366-fe2b049c2c62}')!

Personal comment: ''!

!Personal categoriesForClass!Kernel-Objects! !

!Personal methodsFor!

calcularCosto
^ (SueldoBasico + plus).!

calcularPlus!

cargarDatos
super cargarDatos.
plus := (Prompter prompt: 'Ingrese el plus' ) asNumber.!

plus
^plus.!

plus: unNumero
plus := unNumero.! !

!Personal categoriesForMethods!
calcularCosto!public! !
calcularPlus!public! !
cargarDatos!public! !
plus!public! !
plus:!public! !
!

!Personal class methodsFor!

SueldoBasico
^SueldoBasico.!

SueldoBasico: unNumero
SueldoBasico := unNumero.! !

!Personal class categoriesForMethods!
SueldoBasico!public! !
SueldoBasico:!public! !
!

"Binary Globals"!

