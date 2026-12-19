/**
 * The menu, typed from the photos Robata posted on 3 July 2026. The last two mains come from its
 * earlier copy, because the July picture cuts the list off there. Only spelling was corrected
 * (Futo Maki, Cappuccino, Earl Grey, Piña Colada, Greyhound).
 *
 * After the first design:push the menu is edited in EmVB, not here.
 */

/** "Name | price | detail" */
const list = (text) =>
	text.trim().split("\n").map((row) => {
		const [title, price, description] = row.split("|").map((part) => part.trim());
		return { title, price: `₱${price}`, description };
	});

export const MENU = [
	{
		id: "starters",
		title: "Salads & Starters",
		nav: "Starters",
		japanese: "サラダ・前菜",
		photo: ["robata-scallops", "Grilled scallops with melted cheese and spring onion on a black plate"],
		lists: [
			["Salads", list(`
				Robata Signature Kani Salad | 215
				Tuna Tataki Salad | 215
				Soft Tofu Salad | 195
				Grilled Baby Octopus Salad | 225 | With wasabi sesame dressing
			`)],
			["Starters", list(`
				Kimuchi | 115
				Sweet Potato Fries | 120
				Hamachi Ceviche | 265
				Grilled Scallops | 170 | With cheese and truffle mayo
				Deep Fried Japanese Oyster | 180
				Crispy Nori | 120
			`)],
			["Gyoza", list(`
				Prawn & Shiitake Mushroom Gyoza | 145
				Chicken Gyoza | 140 | With chili ponzu
				Cabbage & Pork Gyoza | 140
				Truffle & Cheese Mushroom Gyoza | 210
			`)],
		],
	},
	{
		id: "skewers",
		title: "Skewers",
		japanese: "串焼き",
		photo: ["robata-skewers", "Glazed skewers with sesame seeds and spring onion"],
		lists: [
			["Skewers", list(`
				Chicken Thigh Skewers | 155 | With steamed rice
				Pork Belly Skewers | 170 | With steamed rice
				Angus Ribs Finger Skewers | 175 | With steamed rice
				Lamb Skewers | 235 | With rice
				Skewers Platter | 335
			`)],
		],
	},
	{
		id: "sushi",
		title: "Sushi, Nigiri & Sashimi",
		nav: "Sushi",
		japanese: "寿司・刺身",
		photo: ["robata-nigiri", "Salmon and tuna nigiri topped with wasabi"],
		lists: [
			["Sushi", list(`
				Futo Maki | 165
				Tonkatsu Roll | 180
				California Maki | 205
				Ebi Tempura Roll | 195
				Spicy Tuna Crunch | 185
				Deep Fried Salmon Roll | 230
				Robata Signature Roll | 265
				Surf and Turf | 265
				Fresh Crab Roll | 265
			`)],
			["Nigiri", list(`
				Salmon Belly Aburi | 195 | 2 pieces
				Wagyu Nigiri | 250 | 2 pieces
				Tuna Nigiri | 145
				Salmon Nigiri | 180
				Hamachi Nigiri | 180
			`)],
			["Sashimi", list(`
				Tuna | 250 | 5 pieces
				Salmon | 285 | 5 pieces
				Hamachi | 285 | 5 pieces
				Sashimi Platter | 430
				Sushi-Sashimi Platter | 485
			`)],
		],
	},
	{
		id: "ramen",
		title: "Ramen",
		japanese: "ラーメン",
		photo: ["robata-wagyu-ramen", "Ramen with sliced beef, enoki mushrooms and spring onion"],
		lists: [
			["Ramen", list(`
				Pork Ramen | 295
				Tantanmen | 290
				Seafood Ramen | 295
				Pork Ribs Ramen | 315 | With curry broth
				Wagyu Ramen | 530
			`)],
		],
	},
	{
		id: "donburi",
		title: "Donburi",
		japanese: "どんぶり",
		lists: [
			["Donburi", list(`
				Braised Short Ribs | 195
				Salmon Mentaiko | 230
				Tonkatsu in Curry Sauce | 205
				Chicken Karaage Donburi | 185
				Angus Beef Gyudon | 215
				Koji Marinated Pork Belly | 185
				Buta No Kakuni | 225
				Hamachi Donburi | 230
			`)],
		],
	},
	{
		id: "mains",
		title: "Mains",
		japanese: "メイン",
		photo: ["robata-short-ribs", "Glazed short ribs with sesame seeds and herbs"],
		lists: [
			["Mains", list(`
				Chicken Karaage | 225
				Robata Spicy Wings | 205
				Sake Marinated Grilled Chicken | 265
				Umami Beef Short Ribs | 395
				Nibuta Pork Belly | 225
				Robata Baby Back Ribs | 395
				Tempura Prawn with Dashi | 255
				Battered Shrimp with Truffle Ponzu | 235
				Grilled Mahi Fish with Ponzu | 315
				Salmon Kama Teriyaki | 345
				Hamachi Kama | 510
				Salmon Steak | 630
				Saikoro Wagyu Cubes | 495
			`)],
		],
	},
	{
		id: "steaks",
		title: "Steaks & Sliders",
		nav: "Steaks",
		japanese: "ステーキ",
		photo: ["robata-steak", "Sliced medium-rare steak on a wooden board with sauces"],
		lists: [
			["Steaks", list(`
				USDA Angus Beef Fillet Mignon | 910 | 200 g
				USDA Angus Choice Picanha | 905 | 300 g
				USDA Angus Choice New York Striploin | 400 | 100 g
				USDA Angus Choice Ribeye | 500 | 100 g
				USDA Angus Choice T-Bone | 400 | 100 g
				USDA Angus Choice Porterhouse | 480 | 100 g
				F1 Wagyu Ribeye | 750 | 100 g
				F1 Wagyu Striploin | 750 | 100 g
			`)],
			["Sliders and bao", list(`
				Beef Sliders in Hokkaido Bun | 185 | 3 pieces
				Lamb Sliders | 200 | 3 pieces
				Deep Fried Bao Bun | 110 | With braised beef
				Steamed Pork Bao Bun | 110
			`)],
		],
	},
	{
		id: "drinks",
		title: "Drinks",
		japanese: "飲み物",
		photo: ["robata-cocktail", "Pink cocktail with a white foam top in a coupe glass"],
		lists: [
			["Cocktails", list(`
				Passionfruit Mojito | 215
				Piña Colada | 215
				Greyhound | 215
				Gin Tonic | 215 | Grapefruit, passionfruit or mulberry
				Kiwi Gimlet | 230
				Basil Julep | 235
				Sakura Sour | 265
				Red Berries Margarita | 265
			`)],
			["Beers", list(`
				Cali | 95
				Heineken | 115
				Budweiser | 150
				Hoegaarden | 170
				Kirin | 185
				Sapporo Premium | 185
				Asahi | 185
				Stella | 185
			`)],
			["Yuzu refreshments", list(`
				Basil Peach Yuzu | 135
				Kaffir Grapefruit | 135
				Mulberry-Yuzu | 135
				Ginger Lemongrass | 135
				Mango Beet | 135
				Lychee Citron | 135
				Strawberry Yuzu | 135
			`)],
			["Signature drinks", list(`
				Earl Grey Red Berries | 140
				Amalfi Kiwi | 140
				Assam Passionfruit | 140
				Santol Sakura | 140
				Coco Matcha | 145
			`)],
			["Soft drinks", list(`
				Coke, Coke Zero, Royal, Sprite | 75
				Pepsi, Pepsi Zero, Mirinda, Mountain Dew, 7UP | 75
				Bottled Water | 30
			`)],
		],
	},
	{
		id: "coffee",
		title: "Coffee & Tea",
		nav: "Coffee",
		japanese: "コーヒー・紅茶",
		lists: [
			["Coffee", list(`
				Espresso | 80
				Americano | 100
				Flat White | 125
				Cappuccino | 130
				Café Latte | 130
				Sakura Latte | 150
			`)],
			["Signature iced coffee", list(`
				Matcha Macadamia | 130
				Choco Tiramisu | 135
				Toffee Caramel | 135
				Spanish Latte | 140
				Vanilla Latte | 150
				Choco Lava | 150
				Coconut Caramel | 150
				Ice Sakura Cream Cheese | 150
				Mango Cream Cheese | 150
			`)],
			["Tea", list(`
				English Breakfast | 65
				Darjeeling | 65
				Earl Grey | 65
				Green Tea | 65
			`)],
		],
	},
];

/** From the platter menu Robata posted in December 2026. */
export const PLATTERS = [
	{
		title: "Supreme Sushi Platter",
		price: "₱1,400",
		contents: ["Robata Roll", "California Roll", "Spicy Tuna Maki", "Tonkatsu Roll (2 pieces)", "Ebi Tempura Roll (2 pieces)", "Deep Fried Salmon Roll"],
	},
	{
		title: "Classic Sushi Platter",
		price: "₱1,200",
		contents: ["California Roll", "Spicy Tuna Maki", "Tonkatsu Roll", "Ebi Tempura Roll", "Salmon Belly Aburi", "Futo Maki"],
	},
	{
		title: "4-in-1 Food Platter",
		price: "₱1,300",
		contents: ["Tempura Roll", "Angus Beef Ribs", "Nibuta Pork Belly", "Robata Spicy Wings"],
	},
	{ title: "Baby Back Ribs Platter", price: "₱1,450" },
	{ title: "Angus Beef Ribs Platter", price: "₱1,450" },
];

/** The lowest price in one list of the menu, with its weight when it is sold by weight. */
export const fromPrice = (listTitle) => {
	const items = MENU.flatMap(({ lists }) => lists).find(([title]) => title === listTitle)[1];
	const amount = ({ price }) => Number(price.slice(1));
	const cheapest = items.reduce((low, item) => (amount(item) < amount(low) ? item : low));
	const weight = /^\d+ g$/.test(cheapest.description ?? "") ? ` for ${cheapest.description}` : "";
	return `From ${cheapest.price}${weight}`;
};
