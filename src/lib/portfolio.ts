export const websiteDemos = [
	{
		slug: 'cafeteria',
		type: 'Cafetería',
		name: 'Café Bruma',
		theme: 'coffee',
		headline: 'Una pausa, un buen café.',
		intro: 'Café, pastelería y tortas por encargo para celebrar en casa.',
		features: 'Carta de cafetería y pastelería, tortas por encargo y horarios.',
		sections: [
			{
				name: 'Café',
				items: [
					{ name: 'Flat white', price: '$3.200' },
					{ name: 'Café filtrado', price: '$3.500' }
				]
			},
			{
				name: 'Pastelería y tortas',
				items: [
					{ name: 'Roll de canela', price: '$3.000' },
					{ name: 'Porción de torta de manjar', price: '$4.800' }
				]
			}
		],
		hours: 'Lunes a sábado, 09:00–19:00',
		location: 'Barrio Centro · Ubicación de ejemplo'
	},
	{
		slug: 'local-de-comida',
		type: 'Comida rápida',
		name: 'La Plancha',
		theme: 'food',
		headline: 'De la plancha a tu mesa.',
		intro:
			'Hamburguesas a la plancha, papas y combos para compartir. Elige tu favorito y retíralo en el local.',
		features: 'Menú de hamburguesas y papas, combos y datos para retiro.',
		sections: [
			{
				name: 'Hamburguesas',
				items: [
					{ name: 'Clásica con queso', price: '$6.500' },
					{ name: 'Doble plancha', price: '$8.900' }
				]
			},
			{
				name: 'Combos y acompañamientos',
				items: [
					{ name: 'Combo clásico con papas', price: '$8.500' },
					{ name: 'Papas para compartir', price: '$4.000' }
				]
			}
		],
		hours: 'Martes a domingo, 12:30–22:00',
		location: 'Retiro en el local · Ubicación de ejemplo'
	},
	{
		slug: 'delivery',
		type: 'Delivery y retiro',
		name: 'Mesa de Barrio',
		theme: 'delivery',
		headline: 'Tu pedido, a tu manera.',
		intro: 'Sándwiches y pizzas para almorzar en casa o pasar a buscar de camino.',
		features: 'Carta para delivery y retiro, categorías y horarios de atención.',
		sections: [
			{
				name: 'Sándwiches',
				items: [
					{ name: 'Churrasco italiano', price: '$6.900' },
					{ name: 'Pollo y palta', price: '$6.200' }
				]
			},
			{
				name: 'Pizzas',
				items: [
					{ name: 'Margarita familiar', price: '$11.900' },
					{ name: 'Pepperoni familiar', price: '$13.500' }
				]
			}
		],
		hours: 'Miércoles a domingo, 12:00–22:00',
		location: 'Delivery y retiro en Linares · Cobertura de ejemplo'
	}
];

type ClientReview = {
	name: string;
	business?: string;
	comment: string;
	rating?: 1 | 2 | 3 | 4 | 5;
};

export const clientReviewGroups: {
	id: string;
	title: string;
	reviews: ClientReview[];
}[] = [
	{ id: 'clientes-desarrollo', title: 'Desarrollo de páginas web y sistemas', reviews: [] },
	{ id: 'clientes-servicio-tecnico', title: 'Servicio técnico', reviews: [] }
];
