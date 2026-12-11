export type PackProduct = {
	name: string;
	description: string;
	demoUrl?: string;
};

export type PackPlan = {
	name: string;
	includes: string[];
	setup: string;
	monthly: string;
	featured?: boolean;
};

export const packProducts: PackProduct[] = [
	{
		name: 'Página web del local',
		description:
			'Carta destacada, horario, ubicación y botón de WhatsApp. Aparece en Google y la actualizamos por ti.',
		demoUrl: 'https://demo-cafe-brv.vercel.app'
	},
	{
		name: 'Carta digital con pedidos',
		description:
			'QR en cada mesa, pedidos ordenados directo a tu WhatsApp y un botón para marcar productos agotados.',
		demoUrl: 'https://carta-brv-production.up.railway.app'
	},
	{
		name: 'Tarjeta de sellos digital',
		description:
			'Tus clientes juntan sellos o descuentos desde el celular, sin tarjetas de cartón ni apps que descargar.',
		demoUrl: 'https://sellos-brv-production.up.railway.app'
	},
	{
		name: 'Placa de reseñas',
		description:
			'Placa NFC y QR en el mesón: el cliente la toca con el celular y llega directo a dejar su reseña en Google.'
	}
];

// Precios de lanzamiento (provisionales, diciembre de 2026).
export const packPlans: PackPlan[] = [
	{
		name: 'Carta',
		includes: [
			'Carta digital con pedidos por WhatsApp',
			'QR impresos para las mesas',
			'Cambios de precios incluidos'
		],
		setup: '$60.000',
		monthly: '$12.000'
	},
	{
		name: 'Local Digital',
		includes: [
			'Página web del local',
			'Carta digital con pedidos',
			'Tarjeta de sellos digital',
			'Mantención y respaldos'
		],
		setup: '$150.000',
		monthly: '$25.000',
		featured: true
	},
	{
		name: 'Completo',
		includes: [
			'Todo lo de Local Digital',
			'Placa de reseñas NFC/QR',
			'Punto de venta con control de caja'
		],
		setup: '$220.000',
		monthly: '$35.000'
	}
];

export const packSteps = [
	'Visitamos tu local y te mostramos las demos en 5 minutos.',
	'Armamos todo con tus productos, fotos y colores en 5 a 7 días hábiles.',
	'Instalamos los QR y la placa, y te enseñamos a usar el panel.',
	'Quedamos a cargo de la mantención, los respaldos y los cambios del mes.'
];

export const packWhatsappText = 'Hola BRV, me interesa el Pack Local Digital para mi negocio.';
