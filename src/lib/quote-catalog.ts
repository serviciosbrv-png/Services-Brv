export const technicalServiceGroups = [
	{
		id: 'diagnostico-mantencion',
		title: 'Diagnóstico y mantención',
		services: [
			{
				name: 'Diagnóstico y reparación',
				price: 'Diagnóstico $8.000',
				description: 'El diagnóstico es gratuito si aceptas la reparación.'
			},
			{
				name: 'Limpieza y mantención',
				price: 'Desde $25.000',
				description:
					'Limpieza interna y externa, revisión de ventilación y cambio de pasta térmica.'
			}
		]
	},
	{
		id: 'software-datos',
		title: 'Software y datos',
		services: [
			{ name: 'Formateo e instalación de Windows', price: 'Desde $20.000' },
			{ name: 'Optimización de computadores', price: '$15.000' },
			{ name: 'Instalación de programas', price: 'Desde $10.000' },
			{ name: 'Respaldo de información', price: 'Desde $10.000' }
		]
	},
	{
		id: 'componentes-armado',
		title: 'Componentes y armado',
		services: [
			{ name: 'Instalación de SSD o RAM', price: 'Desde $15.000' },
			{ name: 'Armado de computadores', price: 'A cotizar' }
		]
	},
	{
		id: 'soporte-redes',
		title: 'Soporte remoto y redes',
		services: [
			{
				name: 'Soporte técnico remoto',
				price: 'Desde $8.000',
				description: 'Disponible en todo Chile.'
			},
			{ name: 'Configuración de redes Wi-Fi', price: 'Desde $15.000' }
		]
	}
];
export const developmentServices = [
	{
		name: 'Desarrollo de páginas web',
		title: 'Páginas web',
		description: 'Landing pages, portafolios, catálogos y sitios para empresas.',
		price: 'Desde $70.000 CLP',
		conditions: 'Se solicita un anticipo del 50%.',
		prompt: 'Tipo de sitio:\nSecciones o funciones que necesito:\nPlazo estimado:'
	},
	{
		name: 'Desarrollo de aplicaciones',
		title: 'Aplicaciones',
		description: 'Apps web o móviles con funciones como reservas, cuentas de usuario o avisos.',
		price: 'A cotizar según alcance',
		prompt:
			'¿Para qué sirve la app y quién la usaría?\nPlataforma y funciones principales:\nPlazo estimado:'
	},
	{
		name: 'Desarrollo de sistemas a medida',
		title: 'Sistemas a medida',
		description:
			'Herramientas internas para gestionar inventario, clientes, órdenes de trabajo o reportes.',
		price: 'A cotizar según alcance',
		prompt:
			'Proceso que quiero organizar o automatizar:\nUsuarios y funciones principales:\nPlazo estimado:'
	}
];

export const packs = [
	{
		name: 'BRV Basic',
		price: '$20.000',
		includes: [
			'Diagnóstico técnico',
			'Instalación de Windows',
			'Instalación de controladores',
			'Optimización básica'
		]
	},
	{
		name: 'BRV Performance',
		price: '$25.000',
		includes: [
			'Diagnóstico técnico',
			'Limpieza de software',
			'Optimización avanzada',
			'Revisión de seguridad'
		]
	},
	{
		name: 'BRV Complete',
		price: '$35.000',
		includes: [
			'Limpieza interna básica',
			'Formateo e instalación',
			'Instalación de controladores',
			'Optimización del equipo'
		]
	},
	{
		name: 'BRV Remote',
		price: '$8.000',
		includes: [
			'Asistencia remota',
			'Diagnóstico técnico',
			'Configuración de software',
			'Resolución de errores simples'
		]
	}
];
export function promotionsAreActive() {
	const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Santiago' }).format();
	return today >= '2026-12-01' && today <= '2026-12-31';
}

export function activeQuoteNames() {
	return [
		...technicalServiceGroups.flatMap((group) => group.services),
		...developmentServices,
		...(promotionsAreActive() ? packs : [])
	].map((item) => item.name);
}
