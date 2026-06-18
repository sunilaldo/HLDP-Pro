const recipes = {
    'chicken biryani': {
        name: 'Chicken Biryani',
        prepTime: '20 minutes',
        cookTime: '40 minutes',
        serves: '4 people',
        ingredients: [
            '2 cups basmati rice', '500g chicken', '2 onions (sliced)', '2 tomatoes (chopped)', '1 cup yogurt',
            '2 tbsp ginger garlic paste', '2 green chilies', '2 tsp biryani masala', '1 tsp turmeric powder',
            '1 tsp chili powder', 'fresh mint leaves', 'fresh coriander leaves', '4 tbsp cooking oil',
            'salt as needed', '4 cups water'
        ],
        cartIngredients: ['Basmati Rice', 'Chicken', 'Onion', 'Tomato', 'Yogurt', 'Ginger Garlic Paste', 'Cooking Oil'],
        preparation: [
            'Wash the basmati rice thoroughly and soak it in water for about 20 minutes.',
            'Clean and cut the chicken into medium sized pieces.',
            'Slice onions and chop tomatoes.'
        ],
        instructions: [
            'Heat oil in a large cooking pot on medium heat.',
            'Add sliced onions and fry until they turn golden brown.',
            'Add ginger garlic paste and sauté for about 1 minute until the raw smell disappears.',
            'Add chopped tomatoes and cook until they become soft.',
            'Add turmeric powder, chili powder, biryani masala and salt. Mix well.',
            'Add the chicken pieces and cook for about 8–10 minutes until the chicken starts to cook and absorb the spices.',
            'Add yogurt and mix well.',
            'Pour 4 cups of water into the pot and bring it to a boil.',
            'Add the soaked basmati rice into the boiling mixture.',
            'Stir gently and cover the pot with a lid.',
            'Cook on low heat for about 15–20 minutes until the rice is fully cooked.',
            'Sprinkle chopped mint leaves and coriander leaves on top.',
            'Turn off the heat and let it rest for a few minutes.',
            'Gently fluff the rice with a fork.',
            'Serve with a side of raita.'
        ],
        servingSuggestions: 'Serve hot with raita or boiled eggs.'
    },
    'veg biryani': {
        name: 'Veg Biryani',
        prepTime: '20 minutes',
        cookTime: '35 minutes',
        serves: '4 people',
        ingredients: [
            '2 cups basmati rice', '1 cup mixed vegetables', '1 potato', '2 onions', '2 tomatoes',
            '1 cup yogurt', '2 tsp biryani masala', 'fresh mint and coriander', '4 tbsp oil', 'salt', '4 cups water'
        ],
        cartIngredients: ['Basmati Rice', 'Mixed Vegetables', 'Potato', 'Onion', 'Tomato', 'Yogurt', 'Cooking Oil'],
        preparation: ['Soak rice for 20 mins', 'Chop veggies', 'Slice onions'],
        instructions: [
            'Heat oil in a pot and fry onions until golden.',
            'Add ginger garlic paste and sauté.',
            'Add tomatoes and cook until soft.',
            'Add biryani masala and salt.',
            'Add veggies and potato, sauté for 5 mins.',
            'Add yogurt and mix.',
            'Add water and boil.',
            'Add rice and cover.',
            'Simmer for 20 mins on low heat.',
            'Check if rice is done.',
            'Add coriander and mint.',
            'Let it sit for 5 mins.',
            'Fluff gently.',
            'Ensure vegetables are not overcooked.',
            'Ready to serve!'
        ],
        servingSuggestions: 'Serve hot with pickle and papad.'
    },
    'mutton biryani': {
        name: 'Mutton Biryani',
        prepTime: '30 minutes',
        cookTime: '60 minutes',
        serves: '4 people',
        ingredients: [
            '500g mutton', '2 cups basmati rice', '2 onions', '2 tomatoes', '1 cup yogurt',
            '3 tsp biryani masala', 'ginger garlic paste', 'green chilies', 'oil', 'salt', '4 cups water'
        ],
        cartIngredients: ['Basmati Rice', 'Mutton', 'Onion', 'Tomato', 'Yogurt', 'Cooking Oil'],
        preparation: ['Clean mutton', 'Soak rice', 'Marinate mutton with yogurt and spices for 1 hour'],
        instructions: [
            'Heat oil in a pressure cooker.',
            'Sauté onions until brown.',
            'Add ginger garlic paste.',
            'Add tomatoes and cook down.',
            'Add marinated mutton and sauté for 10 mins.',
            'Pressure cook mutton with little water for 4-5 whistles until tender.',
            'In a separate pot, boil water and cook rice until 70% done.',
            'Layer the cooked mutton and semi-cooked rice in a pot.',
            'Add mint and coriander between layers.',
            'Top with fried onions.',
            'Seal the pot and cook on "dum" (very low heat) for 15 mins.',
            'Turn off heat and let it rest.',
            'Open carefully to avoid escaping steam.',
            'Mix from the bottom up.',
            'Ensure mutton is falling off the bone.'
        ],
        servingSuggestions: 'Serve with mutton gravy and raita.'
    },
    'masala dosa': {
        name: 'Masala Dosa',
        prepTime: '8 hours',
        cookTime: '20 minutes',
        serves: '4 people',
        ingredients: [
            '3 cups dosa batter', '3 potatoes', '1 onion', 'green chilies', 'mustard seeds',
            'turmeric', 'curry leaves', 'oil', 'salt'
        ],
        cartIngredients: ['Dosa Batter', 'Potato', 'Onion', 'Green Chili', 'Cooking Oil'],
        preparation: ['Boil potatoes', 'Mash them', 'Chop onions'],
        instructions: [
            'Heat oil for potato masala.',
            'Add mustard seeds and curry leaves.',
            'Sauté onions and chilies.',
            'Add turmeric and mashed potatoes.',
            'Add salt and mix well. Set aside.',
            'Heat a flat tawa.',
            'Pour batter and spread thin.',
            'Drizzle oil/ghee around edges.',
            'Wait until base turns golden brown.',
            'Place potato masala in center.',
            'Fold the dosa into a roll or triangle.',
            'Press slightly to set.',
            'Remove from tawa.',
            'Repeat for next dosa.',
            'Keep tawa temperature consistent.'
        ],
        servingSuggestions: 'Serve hot with coconut chutney.'
    },
    'idli': {
        name: 'Soft Idli',
        prepTime: '10 hours',
        cookTime: '15 minutes',
        serves: '4 people',
        ingredients: ['4 cups idli batter', 'water for steaming', 'oil for greasing'],
        cartIngredients: ['Idli Batter'],
        preparation: ['Ferment batter overnight', 'Grease idli molds'],
        instructions: [
            'Prepare the idli steamer with 2 inches of water.',
            'Bring water to a boil.',
            'Stir the fermented batter gently.',
            'Pour batter into each greased mold.',
            'Place the idli stand inside the steamer.',
            'Cover with lid.',
            'Steam on medium-high heat for 10-12 mins.',
            'Turn off heat.',
            'Let it sit for 2 mins.',
            'Remove idli stand carefully.',
            'Use a wet spoon to scoop out idlis.',
            'Check for softness.',
            'Avoid over-steaming to prevent hardness.',
            'Clean molds between batches.',
            'Ready to serve.'
        ],
        servingSuggestions: 'Serve with hot sambar and tomato chutney.'
    },
    'medhu vada': {
        name: 'Medhu Vada',
        prepTime: '4 hours',
        cookTime: '20 minutes',
        serves: '4 people',
        ingredients: [
            '2 cups urad dal', '1 onion', 'green chilies', 'ginger', 'peppercorns',
            'curry leaves', 'oil for deep frying', 'salt'
        ],
        cartIngredients: ['Urad Dal', 'Onion', 'Green Chili', 'Ginger', 'Cooking Oil'],
        preparation: ['Soak dal for 4 hours', 'Grind to thick fluffy batter', 'Chop onions'],
        instructions: [
            'Whisk the batter until it is airy and light.',
            'Add onions, chilies, ginger, pepper and salt.',
            'Mix well.',
            'Heat oil in a deep pan.',
            'Wet your hands with water.',
            'Take a small ball of batter.',
            'Make a hole in the center with your thumb.',
            'Gently drop it into hot oil.',
            'Fry on medium heat.',
            'Wait until bottom turns golden.',
            'Flip and fry other side.',
            'Fry until crisp and brown.',
            'Drain on paper towels.',
            'Maintain oil temperature consistently.',
            'Vadas should be soft inside and crisp outside.'
        ],
        servingSuggestions: 'Serve with coconut chutney.'
    },
    'paneer butter masala': {
        name: 'Paneer Butter Masala',
        prepTime: '15 minutes',
        cookTime: '25 minutes',
        serves: '3 people',
        ingredients: [
            '250g paneer', '2 tomatoes', '1 onion', '10 cashews', '2 tbsp butter',
            '1 tbsp cream', 'garam masala', 'kasuri methi', 'chili powder', 'salt'
        ],
        cartIngredients: ['Paneer', 'Tomato', 'Onion', 'Butter', 'Fresh Cream'],
        preparation: ['Cube paneer', 'Boil onion, tomato and cashews then grind to paste'],
        instructions: [
            'Heat butter in a pan.',
            'Add the prepared onion-tomato-cashew paste.',
            'Sauté until oil separates.',
            'Add chili powder, garam masala and salt.',
            'Add a little water to adjust consistency.',
            'Bring to a gentle simmer.',
            'Add the paneer cubes.',
            'Cook for 5-7 mins on low heat.',
            'Crush kasuri methi between palms and add.',
            'Stir in the fresh cream.',
            'Do not overcook paneer as it becomes rubbery.',
            'Garnish with coriander.',
            'Add a small knob of butter on top.',
            'Check for sweetness and add a pinch of sugar if needed.',
            'Serve rich and creamy.'
        ],
        servingSuggestions: 'Serve with butter naan or garlic naan.'
    },
    'butter chicken': {
        name: 'Butter Chicken',
        prepTime: '2 hours',
        cookTime: '30 minutes',
        serves: '3 people',
        ingredients: [
            '500g chicken', '2 tomatoes', '10 cashews', '3 tbsp butter', '2 tbsp cream',
            'tandoori masala', 'ginger garlic paste', 'yogurt', 'salt'
        ],
        cartIngredients: ['Chicken', 'Tomato', 'Butter', 'Fresh Cream', 'Yogurt'],
        preparation: ['Marinate chicken with yogurt and tandoori masala', 'Grind tomato cashew paste'],
        instructions: [
            'Pan-fry or grill the marinated chicken until cooked.',
            'Set the chicken aside.',
            'In the same pan, add butter.',
            'Add tomato cashew paste.',
            'Sauté until it thickens.',
            'Add spices and salt.',
            'Pour in some water for gravy.',
            'Add the cooked chicken pieces.',
            'Simmer for 10 minutes.',
            'Stir in fresh cream.',
            'Add kasuri methi for aroma.',
            'Finish with a dollop of butter.',
            'Ensure the sauce is smooth and orange.',
            'Adjust spice level with cream.',
            'Ready to enjoy.'
        ],
        servingSuggestions: 'Serve with hot rotis or jeera rice.'
    },
    'fried rice': {
        name: 'Vegetable Fried Rice',
        prepTime: '20 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: [
            '2 cups cooked rice', '1/2 cup chopped veggies', '2 garlic cloves', '1 tbsp soy sauce',
            '1 tsp vinegar', '1/2 tsp pepper', '2 tbsp oil', 'spring onions', 'salt'
        ],
        cartIngredients: ['Basmati Rice', 'Mixed Vegetables', 'Garlic', 'Soy Sauce', 'Cooking Oil'],
        preparation: ['Use cold cooked rice', 'Finely chop all veggies'],
        instructions: [
            'Heat oil in a wok on high heat.',
            'Add minced garlic and sauté.',
            'Add chopped vegetables.',
            'Stir-fry on high heat for 3-4 mins until tender-crisp.',
            'Add the cold cooked rice.',
            'Break lumps gently.',
            'Add soy sauce and vinegar.',
            'Season with pepper and salt.',
            'Toss everything together quickly.',
            'Ensure the rice is coated with sauce.',
            'Add chopped spring onions.',
            'Fry for another 2 minutes.',
            'Check for seasoning.',
            'Avoid over-stirring to prevent mushy rice.',
            'Serve smoky and hot.'
        ],
        servingSuggestions: 'Serve with Gobi Manchurian.'
    },
    'noodles': {
        name: 'Hakka Noodles',
        prepTime: '15 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: [
            '200g noodles', '1 cup sliced veggies', '1 onion', '1 tbsp soy sauce',
            '1 tbsp chili sauce', 'garlic', 'oil', 'salt', 'pepper'
        ],
        cartIngredients: ['Noodles', 'Mixed Vegetables', 'Onion', 'Garlic', 'Cooking Oil', 'Soy Sauce'],
        preparation: ['Boil noodles until 90% cooked', 'Rinse with cold water', 'Slice veggies thinly'],
        instructions: [
            'Heat oil in a large wok.',
            'Sauté minced garlic and onions.',
            'Add sliced vegetables (cabbage, carrot, capsicum).',
            'Stir-fry on high heat for 3 mins.',
            'Add the boiled noodles.',
            'Add soy sauce and chili sauce.',
            'Add pepper and a pinch of salt.',
            'Use two spatulas to toss the noodles.',
            'Ensure veggies are evenly distributed.',
            'Cook for 3-5 mins on high flame.',
            'The high heat gives it a street-style flavor.',
            'Garnish with spring onions.',
            'Check for noodle texture.',
            'Do not over-boil noodles initially.',
            'Serve immediately.'
        ],
        servingSuggestions: 'Serve with chili chicken.'
    },
    'pasta': {
        name: 'Creamy White Sauce Pasta',
        prepTime: '10 minutes',
        cookTime: '20 minutes',
        serves: '2 people',
        ingredients: [
            '250g penne pasta', '2 cups milk', '2 tbsp butter', '2 tbsp flour',
            '1/2 cup cheese', 'oregano', 'chili flakes', 'salt', '1/2 cup capsicum and corn'
        ],
        cartIngredients: ['Pasta', 'Milk', 'Butter', 'Cheese', 'Capsicum', 'Sweet Corn'],
        preparation: ['Boil pasta al dente', 'Chop capsicum'],
        instructions: [
            'Drain pasta and keep aside.',
            'Melt butter in a pan.',
            'Whisk in flour on low heat for 1 min.',
            'Slowly add milk while whisking to avoid lumps.',
            'Cook until sauce thickens.',
            'Add sautéed capsicum and corn.',
            'Stir in cheese until melted.',
            'Add oregano, chili flakes and salt.',
            'Toss in cooked pasta.',
            'Mix well to coat thoroughly.',
            'Add pasta water if too dry.',
            'Simmer for 2 mins.',
            'Check for creamy consistency.',
            'Add more cheese if desired.',
            'Serve hot.'
        ],
        servingSuggestions: 'Serve with garlic bread.'
    },
    'burger': {
        name: 'Classic Veg Burger',
        prepTime: '20 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: [
            '2 burger buns', '2 veggie patties', '2 cheese slices', 'onion', 'tomato',
            'lettuce', 'mayonnaise', 'ketchup', 'butter'
        ],
        cartIngredients: ['Burger Buns', 'Veggie Patties', 'Cheese Slices', 'Onion', 'Tomato', 'Lettuce', 'Mayonnaise'],
        preparation: ['Toast patties', 'Slice veggies'],
        instructions: [
            'Toast the inner sides of burger buns with butter.',
            'Mix mayo and ketchup for the sauce.',
            'Spread sauce on both halves of the bun.',
            'Place a lettuce leaf on the bottom bun.',
            'Place the hot crispy patty on top.',
            'Add a cheese slice immediately over the patty.',
            'Overlay with tomato and onion slices.',
            'Place the top bun over everything.',
            'Press down gently.',
            'Optionally toast the whole burger for a minute.',
            'Keep it stable with a toothpick if needed.',
            'Enjoy the crunch.',
            'Adjust sauce levels as per taste.',
            'Serve warm.',
            'Ready to eat.'
        ],
        servingSuggestions: 'Serve with fries and ketchup.'
    },
    'pizza': {
        name: 'Homemade Margherita Pizza',
        prepTime: '30 minutes',
        cookTime: '15 minutes',
        serves: '1-2 people',
        ingredients: [
            '1 pizza base', '1/2 cup pizza sauce', '1 cup mozzarella cheese', '1 tomato',
            'fresh basil', 'oregano', 'chili flakes', 'olive oil'
        ],
        cartIngredients: ['Pizza Base', 'Pizza Sauce', 'Cheese', 'Tomato', 'Olive Oil'],
        preparation: ['Preheat oven/pan', 'Slice tomatoes'],
        instructions: [
            'Place the pizza base on a flat surface.',
            'Spread pizza sauce evenly, leaving the edges.',
            'Sprinkle half the mozzarella cheese.',
            'Arrange tomato slices on top.',
            'Cover with the remaining cheese.',
            'Drizzle a little olive oil.',
            'Bake in preheated oven at 200°C for 10-12 mins.',
            'Or cook in a covered pan on low heat until cheese melts.',
            'Check for a crisp bottom.',
            'Remove from heat.',
            'Add fresh basil leaves.',
            'Sprinkle oregano and chili flakes.',
            'Cut into slices.',
            'Serve bubbling hot.',
            'Enjoy the cheese pull.'
        ],
        servingSuggestions: 'Serve with a fresh garden salad.'
    },
    'shawarma': {
        name: 'Chicken Shawarma',
        prepTime: '2 hours',
        cookTime: '20 minutes',
        serves: '2 people',
        ingredients: [
            '2 pita breads', '250g chicken strips', 'garlic dip', 'pickled veg', 'cabbage',
            'tahini', 'cumin', 'paprika', 'lemon juice', 'oil'
        ],
        cartIngredients: ['Chicken', 'Pita Bread', 'Garlic', 'Cabbage', 'Lemon'],
        preparation: ['Marinate chicken with spices and lemon', 'Prepare garlic sauce'],
        instructions: [
            'Sauté marinated chicken in a pan until browned and tender.',
            'Shred the cooked chicken into smaller pieces.',
            'Warm the pita bread on a tawa.',
            'Spread a generous layer of garlic dip on pita.',
            'Add shredded chicken in the center.',
            'Top with cabbage and pickled vegetables.',
            'Drizzle tahini or extra sauce.',
            'Roll the pita tightly.',
            'Wrap the bottom in foil or paper.',
            'Optionally grill the roll for 1 min.',
            'Serve as the classic wrap.',
            'Ensure the chicken is juicy.',
            'Balance with spicy sauce if needed.',
            'Easy to handle and eat.',
            'Perfect for a quick meal.'
        ],
        servingSuggestions: 'Serve with extra garlic dip.'
    },
    'chicken 65': {
        name: 'Spicy Chicken 65',
        prepTime: '30 minutes',
        cookTime: '20 minutes',
        serves: '3 people',
        ingredients: [
            '500g chicken cubes', 'corn flour', 'curd', 'ginger garlic paste', 'curry leaves',
            'green chilies', 'red chili powder', 'oil', 'salt'
        ],
        cartIngredients: ['Chicken', 'Ginger Garlic Paste', 'Yogurt', 'Cooking Oil', 'Green Chili'],
        preparation: ['Marinate chicken with spices, corn flour and curd'],
        instructions: [
            'Heat oil for deep frying.',
            'Deep fry the marinated chicken pieces until crisp.',
            'Drain and set aside.',
            'In another pan, heat 1 tbsp oil.',
            'Sauté curry leaves and slit green chilies.',
            'Add a little more chili powder for color.',
            'Add the fried chicken back to the pan.',
            'Toss well so aromatics coat the chicken.',
            'Sauté for 2-3 minutes on high heat.',
            'Garnish with onions and lemon.',
            'The chicken should be vibrant red.',
            'Keep it dry for a starter.',
            'Serve with lemon wedges.',
            'Perfectly spicy and tangy.',
            'Ready to serve.'
        ],
        servingSuggestions: 'Serve as a starter with onion rings.'
    },
    'vegetable curry': {
        name: 'Mixed Vegetable Curry',
        prepTime: '20 minutes',
        cookTime: '30 minutes',
        serves: '4 people',
        ingredients: [
            '2 cups mixed veggies', '1 onion', '2 tomatoes', 'ginger garlic paste',
            'clove and cardamom', 'turmeric powder', 'corum powder', 'oil', 'salt'
        ],
        cartIngredients: ['Mixed Vegetables', 'Onion', 'Tomato', 'Ginger Garlic Paste', 'Cooking Oil'],
        preparation: ['Chop all veggies', 'Finely chop onions and tomatoes'],
        instructions: [
            'Heat oil and add whole spices.',
            'Sauté onions until golden.',
            'Add ginger garlic paste.',
            'Add tomatoes and cook until soft.',
            'Add turmeric, coriander and chili powder.',
            'Add the mixed vegetables.',
            'Sauté for 5 minutes.',
            'Pour in 1 cup of water.',
            'Cover and cook for 15 minutes.',
            'Check for veggie tenderness.',
            'Adjust salt level.',
            'Simmer until gravy thickens.',
            'Garnish with fresh coriander.',
            'Ensure a balanced flavor.',
            'Ready for a healthy meal.'
        ],
        servingSuggestions: 'Serve with paratha or steamed rice.'
    },
    'egg curry': {
        name: 'Boiled Egg Curry',
        prepTime: '15 minutes',
        cookTime: '20 minutes',
        serves: '3 people',
        ingredients: [
            '4 eggs', '1 onion', '2 tomatoes', 'ginger garlic paste', 'green chilies',
            'garam masala', 'turmeric', 'oil', 'salt'
        ],
        cartIngredients: ['Egg', 'Onion', 'Tomato', 'Ginger Garlic Paste', 'Cooking Oil'],
        preparation: ['Boil and peel eggs', 'Slit eggs slightly'],
        instructions: [
            'Fry boiled eggs in a little turmeric and oil until outer layer is crisp.',
            'Remove eggs and set aside.',
            'In the same oil, sauté onions.',
            'Add ginger garlic paste and chilies.',
            'Add tomatoes and cook to a pulp.',
            'Add spices and salt.',
            'Add water to make gravy.',
            'Simmer for 5 mins.',
            'Place the eggs back in the gravy.',
            'Cook for another 5 mins so gravy enters slit eggs.',
            'Check for medium consistency.',
            'Garnish with coriander.',
            'The aroma should be rich.',
            'Adjust spice as needed.',
            'Serve hot.'
        ],
        servingSuggestions: 'Serve with chapatis or rice.'
    },
    'pongal': {
        name: 'Ven Pongal',
        prepTime: '10 minutes',
        cookTime: '20 minutes',
        serves: '3 people',
        ingredients: [
            '1 cup raw rice', '1/2 cup moong dal', '1 tsp peppercorns', '1 tsp cumin seeds',
            'ginger', 'curry leaves', 'ghee', 'cashews', 'salt'
        ],
        cartIngredients: ['Basmati Rice', 'Moong Dal', 'Ghee', 'Ginger'],
        preparation: ['Wash rice and dal together'],
        instructions: [
            'Pressure cook rice and dal with 4.5 cups water and salt.',
            'Cook for 4-5 whistles until very soft and mushy.',
            'Mash them slightly with a spoon.',
            'In a separate small pan, heat ghee.',
            'Roast cashews until golden.',
            'Add cumin seeds and peppercorns.',
            'Add ginger and curry leaves.',
            'Pour this tempering over the mashed rice and dal.',
            'Mix thoroughly so ghee covers it all.',
            'The consistency should be creamy.',
            'Check for salt.',
            'Keep it piping hot.',
            'Do not skimp on ghee.',
            'Ready for a comforting breakfast.',
            'Traditional South Indian style.'
        ],
        servingSuggestions: 'Serve with sambar and coconut chutney.'
    },
    'tomato soup': {
        name: 'Creamy Tomato Soup',
        prepTime: '10 minutes',
        cookTime: '20 minutes',
        serves: '2 people',
        ingredients: [
            '4 large tomatoes', '1 small onion', '1 carrot', '2 garlic cloves',
            '1 tbsp butter', '1/2 cup cream', 'pepper', 'croutons', 'salt'
        ],
        cartIngredients: ['Tomato', 'Onion', 'Carrot', 'Garlic', 'Butter', 'Fresh Cream'],
        preparation: ['Roughly chop tomatoes, onions and carrots'],
        instructions: [
            'Pressure cook veggies with 1 cup water and salt for 3 whistles.',
            'Let it cool and blend into a smooth puree.',
            'Strain the puree to remove seeds and skin.',
            'Heat butter in a pot.',
            'Pour in the strained tomato liquid.',
            'Add pepper and adjust salt.',
            'Bring to a boil.',
            'Simmer for 5 mins.',
            'Add fresh cream and stir.',
            'Do not boil for too long after adding cream.',
            'The soup should be thin but creamy.',
            'Garnish with croutons.',
            'Perfect for cold days.',
            'Sweeten with a pinch of sugar if too tangy.',
            'Serve in bowls.'
        ],
        servingSuggestions: 'Serve with bread sticks or croutons.'
    },
    'chicken curry': {
        name: 'Homestyle Chicken Curry',
        prepTime: '20 minutes',
        cookTime: '40 minutes',
        serves: '4 people',
        ingredients: [
            '500g chicken', '2 onions', '2 tomatoes', 'ginger garlic paste', 'spices',
            'coriander powder', 'chili powder', 'oil', 'salt', 'curry leaves'
        ],
        cartIngredients: ['Chicken', 'Onion', 'Tomato', 'Ginger Garlic Paste', 'Cooking Oil'],
        preparation: ['Clean chicken', 'Chop onions and tomatoes'],
        instructions: [
            'Heat oil and add whole spices.',
            'Sauté onions until dark golden.',
            'Add ginger garlic paste.',
            'Add tomatoes and cook down.',
            'Add spice powders and salt.',
            'Add chicken and cook on high heat for 5 mins.',
            'Add 1.5 cups of water.',
            'Cover and cook on medium for 20-25 mins.',
            'Chicken should be cooked through.',
            'Check for gravy thickess.',
            'Add garam masala towards the end.',
            'Garnish with plenty of coriander.',
            'Perfectly balanced curry.',
            'Ready to serve.',
            'Flavorful and aromatic.'
        ],
        servingSuggestions: 'Serve with steamed rice or paratha.'
    },

    // ── SOUTH INDIAN ──
    'plain dosa': {
        name: 'Plain Dosa',
        prepTime: '8 hours (fermentation)',
        cookTime: '10 minutes',
        serves: '4 people',
        ingredients: ['3 cups dosa batter', 'oil or ghee', 'salt'],
        cartIngredients: ['Raw Rice', 'Urad Dal', 'Cooking Oil'],
        preparation: ['Ferment batter overnight', 'Bring batter to room temperature'],
        instructions: [
            'Heat a non-stick tawa on medium-high heat.',
            'Sprinkle a few drops of water — it should sizzle immediately.',
            'Pour a ladle of batter in the centre.',
            'Spread quickly in a circular motion to a thin disc.',
            'Drizzle 1 tsp oil or ghee around the edges.',
            'Cook until the bottom turns golden and the edges lift.',
            'Flip carefully and cook for 30 seconds if desired.',
            'Fold and serve immediately.'
        ],
        servingSuggestions: 'Serve hot with coconut chutney and sambar.'
    },
    'upma': {
        name: 'Upma',
        prepTime: '5 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: ['1 cup semolina (rava)', '2 cups water', '1 onion', 'green chilies', 'mustard seeds', 'curry leaves', 'ginger', 'ghee', 'salt', 'cashews'],
        cartIngredients: ['Semolina (Rava)', 'Onion', 'Green Chili', 'Ginger', 'Ghee'],
        preparation: ['Dry roast rava until light golden', 'Chop onion and chilies'],
        instructions: [
            'Heat ghee in a pan, add mustard seeds and let them splutter.',
            'Add curry leaves, ginger, and green chilies.',
            'Sauté onions until translucent.',
            'Add 2 cups of water and salt, bring to a boil.',
            'Reduce heat and slowly add roasted rava while stirring continuously.',
            'Mix well to avoid lumps.',
            'Cover and cook on low for 3 minutes.',
            'Garnish with cashews and serve hot.'
        ],
        servingSuggestions: 'Serve with coconut chutney.'
    },
    'appam': {
        name: 'Appam',
        prepTime: '8 hours',
        cookTime: '15 minutes',
        serves: '4 people',
        ingredients: ['2 cups raw rice', '1/2 cup coconut milk', '1 tsp yeast', 'sugar', 'salt'],
        cartIngredients: ['Raw Rice', 'Coconut Milk', 'Cooking Oil'],
        preparation: ['Soak rice 4 hours, grind with coconut milk', 'Ferment with yeast overnight'],
        instructions: [
            'Mix batter with sugar and salt; it should be thin.',
            'Heat an appam pan (appachatti) and grease lightly.',
            'Pour a ladle of batter in the centre.',
            'Swirl the pan quickly so batter coats the sides thinly.',
            'Cover with a lid.',
            'Cook 2–3 minutes until centre is cooked and edges are crispy.',
            'Do not flip — appam cooks only on one side.',
            'Remove gently and serve immediately.'
        ],
        servingSuggestions: 'Serve with coconut milk and stew.'
    },
    'idiyappam': {
        name: 'Idiyappam',
        prepTime: '15 minutes',
        cookTime: '10 minutes',
        serves: '3 people',
        ingredients: ['2 cups rice flour', '2 cups water', 'salt', 'oil for greasing'],
        cartIngredients: ['Rice Flour', 'Cooking Oil'],
        preparation: ['Boil water with salt and oil', 'Mix into rice flour to form soft dough'],
        instructions: [
            'Prepare soft, pliable dough using hot water and rice flour.',
            'Fill the idiyappam press with dough.',
            'Grease idli plates or a steamer plate.',
            'Press dough through the press in circular motions onto the plates.',
            'Stack filled plates in a steamer.',
            'Steam for 8–10 minutes until cooked through.',
            'Remove gently with a wet spoon.',
            'Serve immediately while soft.'
        ],
        servingSuggestions: 'Serve with coconut milk or vegetable stew.'
    },

    // ── BIRYANI ──
    'egg biryani': {
        name: 'Egg Biryani',
        prepTime: '20 minutes',
        cookTime: '35 minutes',
        serves: '3 people',
        ingredients: ['2 cups basmati rice', '4 eggs', '2 onions', '2 tomatoes', '1 cup yogurt', 'biryani masala', 'ginger garlic paste', 'mint', 'oil', 'salt'],
        cartIngredients: ['Basmati Rice', 'Onion', 'Tomato', 'Yogurt', 'Cooking Oil'],
        preparation: ['Soak rice 20 mins', 'Hard-boil and peel eggs', 'Slit eggs lightly'],
        instructions: [
            'Heat oil and fry onions until golden brown.',
            'Add ginger garlic paste and sauté.',
            'Add tomatoes, cook until soft.',
            'Add biryani masala, yogurt, and salt.',
            'Fry the slit eggs lightly in the masala.',
            'Add water and bring to boil.',
            'Add soaked rice, cover and cook on low heat 18 minutes.',
            'Layer with mint, cover and rest 5 minutes.'
        ],
        servingSuggestions: 'Serve with raita and lemon wedges.'
    },
    'hyderabadi biryani': {
        name: 'Hyderabadi Biryani',
        prepTime: '3 hours',
        cookTime: '1 hour',
        serves: '4 people',
        ingredients: ['500g chicken', '2 cups basmati rice', 'fried onions', 'yogurt', 'saffron', 'rose water', 'biryani masala', 'ghee', 'mint', 'oil', 'salt'],
        cartIngredients: ['Basmati Rice', 'Chicken', 'Yogurt', 'Ghee', 'Onion'],
        preparation: ['Marinate chicken overnight in yogurt and spices', 'Soak saffron in warm milk'],
        instructions: [
            'Cook marinated chicken until 70% done.',
            'Parboil rice to 70% doneness, drain.',
            'Layer half the rice in a heavy pot.',
            'Place chicken masala over rice.',
            'Cover with remaining rice.',
            'Drizzle saffron milk, rose water, and ghee generously.',
            'Top with fried onions and mint.',
            'Seal pot with dough or foil and cook dum on very low heat 25 minutes.'
        ],
        servingSuggestions: 'Serve with mirchi ka salan and raita.'
    },

    // ── NORTH INDIAN ──
    'dal tadka': {
        name: 'Dal Tadka',
        prepTime: '10 minutes',
        cookTime: '25 minutes',
        serves: '4 people',
        ingredients: ['1 cup toor dal', '1 onion', '2 tomatoes', 'ginger garlic paste', 'cumin seeds', 'turmeric', 'chili powder', 'ghee', 'coriander', 'salt'],
        cartIngredients: ['Toor Dal', 'Onion', 'Tomato', 'Ghee', 'Ginger'],
        preparation: ['Wash and soak dal 20 minutes'],
        instructions: [
            'Pressure cook dal with turmeric and salt for 4 whistles until mushy.',
            'Heat ghee in a pan, add cumin seeds.',
            'Sauté onions until golden, add ginger garlic paste.',
            'Add tomatoes and cook until oil separates.',
            'Add chili powder and mix well.',
            'Pour the tadka into the cooked dal.',
            'Add water to adjust consistency and simmer 5 minutes.',
            'Finish with a generous drizzle of ghee and coriander.'
        ],
        servingSuggestions: 'Serve with jeera rice or phulka.'
    },
    'chole bhature': {
        name: 'Chole Bhature',
        prepTime: '8 hours',
        cookTime: '40 minutes',
        serves: '4 people',
        ingredients: ['2 cups kabuli chana', '2 onions', '3 tomatoes', 'chole masala', 'ginger garlic paste', 'tea bag', 'oil', 'salt', '2 cups maida', 'yogurt', 'baking soda'],
        cartIngredients: ['Kabuli Chana', 'Onion', 'Tomato', 'Maida', 'Cooking Oil'],
        preparation: ['Soak chana overnight', 'Knead bhature dough and rest 2 hours'],
        instructions: [
            'Pressure cook chana with a tea bag for deep colour, 5 whistles.',
            'Make onion-tomato gravy with chole masala.',
            'Add cooked chana to gravy, simmer 15 minutes.',
            'Mash a few chanas for thick consistency.',
            'Roll bhature dough into oval discs.',
            'Deep-fry bhature in hot oil until puffed and golden.',
            'Drain on paper towels.',
            'Serve chole alongside hot bhature.'
        ],
        servingSuggestions: 'Serve with sliced onions, lemon, and pickle.'
    },
    'rajma masala': {
        name: 'Rajma Masala',
        prepTime: '8 hours',
        cookTime: '40 minutes',
        serves: '4 people',
        ingredients: ['2 cups red kidney beans', '2 onions', '3 tomatoes', 'ginger garlic paste', 'rajma masala', 'cumin seeds', 'ghee', 'coriander', 'salt'],
        cartIngredients: ['Kabuli Chana', 'Onion', 'Tomato', 'Ghee', 'Cooking Oil'],
        preparation: ['Soak rajma overnight', 'Pressure cook until very tender'],
        instructions: [
            'Pressure cook soaked rajma 6–7 whistles until soft.',
            'In a pan, heat ghee and sauté cumin seeds.',
            'Fry onions until dark golden.',
            'Add ginger garlic paste and tomatoes, cook until masala is thick.',
            'Add rajma masala and salt.',
            'Add cooked rajma with cooking water.',
            'Mash some beans for thick gravy.',
            'Simmer 15 minutes and garnish with coriander.'
        ],
        servingSuggestions: 'Serve with steamed basmati rice.'
    },
    'palak paneer': {
        name: 'Palak Paneer',
        prepTime: '15 minutes',
        cookTime: '20 minutes',
        serves: '3 people',
        ingredients: ['250g paneer', '4 cups spinach', '1 onion', '1 tomato', 'ginger garlic paste', 'cream', 'butter', 'garam masala', 'salt'],
        cartIngredients: ['Paneer', 'Spinach', 'Onion', 'Tomato', 'Butter'],
        preparation: ['Blanch spinach in boiling water 2 minutes, blend to smooth puree'],
        instructions: [
            'Heat butter in a pan, sauté onions until soft.',
            'Add ginger garlic paste and tomato, cook until thick.',
            'Add garam masala and salt.',
            'Pour in the spinach puree and mix well.',
            'Add water to adjust consistency, simmer 5 minutes.',
            'Add paneer cubes gently.',
            'Cook 3 minutes on low heat.',
            'Swirl in cream and serve immediately.'
        ],
        servingSuggestions: 'Serve with garlic naan or roti.'
    },

    // ── CHINESE ──
    'chicken fried rice': {
        name: 'Chicken Fried Rice',
        prepTime: '15 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: ['2 cups cooked rice', '150g boneless chicken', 'garlic', 'spring onions', 'soy sauce', 'egg', 'capsicum', 'carrot', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Basmati Rice', 'Chicken', 'Carrot', 'Capsicum', 'Cooking Oil'],
        preparation: ['Use cold day-old rice', 'Dice chicken small', 'Chop vegetables'],
        instructions: [
            'Heat oil in a wok on high heat, stir-fry chicken until cooked, set aside.',
            'In the same wok, scramble egg and set aside.',
            'Sauté garlic, add vegetables and stir-fry 2 minutes.',
            'Add cold rice, break lumps and toss on high heat.',
            'Return chicken and egg to wok.',
            'Add soy sauce, salt, and pepper.',
            'Toss everything together 3 minutes on high flame.',
            'Garnish with spring onions and serve hot.'
        ],
        servingSuggestions: 'Serve with chili chicken or sweet-sour soup.'
    },
    'egg fried rice': {
        name: 'Egg Fried Rice',
        prepTime: '10 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: ['2 cups cooked rice', '3 eggs', 'garlic', 'spring onions', 'soy sauce', 'vinegar', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Basmati Rice', 'Cooking Oil', 'Garlic'],
        preparation: ['Use cold cooked rice', 'Beat eggs'],
        instructions: [
            'Heat oil in wok, scramble beaten eggs and break into pieces, set aside.',
            'Sauté minced garlic in the same wok.',
            'Add cold rice and stir-fry on high heat.',
            'Add soy sauce and vinegar.',
            'Season with salt and pepper.',
            'Add back the scrambled eggs and toss together.',
            'Stir-fry 2 more minutes on high flame.',
            'Garnish with spring onions.'
        ],
        servingSuggestions: 'Serve with gobi manchurian.'
    },
    'chicken noodles': {
        name: 'Chicken Hakka Noodles',
        prepTime: '15 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: ['200g noodles', '150g chicken strips', 'cabbage', 'carrot', 'capsicum', 'soy sauce', 'chili sauce', 'garlic', 'oil', 'pepper', 'salt'],
        cartIngredients: ['Noodles', 'Chicken', 'Cabbage', 'Capsicum', 'Carrot', 'Cooking Oil'],
        preparation: ['Boil noodles 90%, rinse cold water', 'Slice chicken and vegetables thin'],
        instructions: [
            'Stir-fry chicken strips in hot oil until golden, set aside.',
            'Sauté garlic and all vegetables on high heat 3 minutes.',
            'Add boiled noodles and toss well.',
            'Add soy sauce, chili sauce, salt, and pepper.',
            'Return chicken to wok.',
            'Toss everything together using two spatulas.',
            'Cook on high flame 3 minutes for smoky street flavour.',
            'Serve immediately.'
        ],
        servingSuggestions: 'Serve with chili chicken.'
    },
    'gobi manchurian': {
        name: 'Gobi Manchurian',
        prepTime: '15 minutes',
        cookTime: '20 minutes',
        serves: '3 people',
        ingredients: ['1 small cauliflower', 'corn flour', 'maida', 'ginger garlic paste', 'soy sauce', 'chili sauce', 'spring onions', 'capsicum', 'oil', 'salt'],
        cartIngredients: ['Cauliflower', 'Maida', 'Capsicum', 'Cooking Oil', 'Garlic'],
        preparation: ['Cut cauliflower into florets', 'Make batter with maida, corn flour, and spices'],
        instructions: [
            'Coat florets in batter and deep-fry until crispy, set aside.',
            'Heat 2 tbsp oil, sauté ginger garlic paste.',
            'Add chopped capsicum and stir-fry 2 minutes.',
            'Add soy sauce, chili sauce, and a little water.',
            'Simmer until sauce thickens.',
            'Add fried gobi florets and toss to coat.',
            'Cook 2 minutes on high heat.',
            'Garnish with spring onions and serve hot.'
        ],
        servingSuggestions: 'Serve as a starter or with fried rice.'
    },

    // ── ITALIAN ──
    'red sauce pasta': {
        name: 'Red Sauce Pasta',
        prepTime: '10 minutes',
        cookTime: '20 minutes',
        serves: '2 people',
        ingredients: ['250g penne', '3 tomatoes', '4 garlic cloves', '1 onion', 'olive oil', 'basil', 'oregano', 'chili flakes', 'cheese', 'salt'],
        cartIngredients: ['Pasta', 'Tomato', 'Garlic', 'Onion', 'Olive Oil', 'Cheese'],
        preparation: ['Boil pasta al dente, reserve pasta water', 'Blanch and puree tomatoes'],
        instructions: [
            'Heat olive oil, sauté garlic and onion until soft.',
            'Add tomato puree and cook 10 minutes until deep red.',
            'Season with oregano, chili flakes, and salt.',
            'Add a splash of pasta water to loosen sauce.',
            'Add cooked pasta and toss to coat.',
            'Simmer 2 minutes so pasta absorbs sauce.',
            'Top with grated cheese.',
            'Garnish with fresh basil and serve hot.'
        ],
        servingSuggestions: 'Serve with garlic bread.'
    },
    'chicken alfredo': {
        name: 'Chicken Alfredo',
        prepTime: '10 minutes',
        cookTime: '20 minutes',
        serves: '2 people',
        ingredients: ['250g fettuccine', '200g chicken breast', '2 cups cream', '4 tbsp butter', '1/2 cup parmesan', 'garlic', 'pepper', 'salt'],
        cartIngredients: ['Pasta', 'Chicken', 'Butter', 'Cheese', 'Cream'],
        preparation: ['Boil pasta al dente', 'Slice chicken into strips'],
        instructions: [
            'Season chicken with salt and pepper, pan-fry in butter until golden.',
            'Remove chicken and slice.',
            'In same pan, sauté garlic in butter.',
            'Add cream and bring to gentle simmer.',
            'Stir in parmesan until melted and sauce thickens.',
            'Add pasta and toss to coat well.',
            'Place sliced chicken on top.',
            'Finish with cracked pepper and extra parmesan.'
        ],
        servingSuggestions: 'Serve immediately with garlic bread.'
    },
    'spaghetti': {
        name: 'Spaghetti Bolognese',
        prepTime: '10 minutes',
        cookTime: '30 minutes',
        serves: '2 people',
        ingredients: ['200g spaghetti', '300g chicken mince', '2 tomatoes', '1 onion', '4 garlic cloves', 'olive oil', 'oregano', 'basil', 'chili flakes', 'salt', 'cheese'],
        cartIngredients: ['Pasta', 'Chicken', 'Tomato', 'Onion', 'Garlic', 'Olive Oil', 'Cheese'],
        preparation: ['Boil spaghetti al dente', 'Blend tomatoes to puree'],
        instructions: [
            'Sauté garlic and onion in olive oil until soft.',
            'Add chicken mince and brown well.',
            'Add tomato puree, oregano, chili flakes, and salt.',
            'Simmer sauce 15 minutes until thick.',
            'Add cooked spaghetti to pan and toss.',
            'Add pasta water if sauce is too thick.',
            'Plate with a twist of spaghetti.',
            'Top with grated cheese and basil.'
        ],
        servingSuggestions: 'Serve with garlic bread and salad.'
    },
    'lasagna': {
        name: 'Classic Lasagna',
        prepTime: '20 minutes',
        cookTime: '45 minutes',
        serves: '4 people',
        ingredients: ['12 lasagna sheets', '400g chicken mince', '3 tomatoes', 'béchamel sauce', '2 cups mozzarella', 'olive oil', 'garlic', 'onion', 'oregano', 'salt'],
        cartIngredients: ['Pasta', 'Chicken', 'Tomato', 'Cheese', 'Butter', 'Milk', 'Olive Oil'],
        preparation: ['Parboil lasagna sheets', 'Make meat sauce and béchamel separately'],
        instructions: [
            'Brown chicken mince with garlic and onion.',
            'Add tomato, oregano, and salt — simmer 15 minutes.',
            'Grease a baking dish.',
            'Layer: meat sauce → lasagna sheets → béchamel → cheese.',
            'Repeat layers finishing with béchamel and cheese on top.',
            'Cover with foil and bake 180°C for 25 minutes.',
            'Remove foil, bake another 10 minutes until golden.',
            'Rest 5 minutes before slicing.'
        ],
        servingSuggestions: 'Serve with garlic bread and green salad.'
    },

    // ── FAST FOOD ──
    'chicken burger': {
        name: 'Crispy Chicken Burger',
        prepTime: '30 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: ['2 burger buns', '2 boneless chicken thighs', 'corn flour', 'egg', 'breadcrumbs', 'paprika', 'garlic powder', 'lettuce', 'tomato', 'mayonnaise', 'oil'],
        cartIngredients: ['Chicken', 'Bread', 'Tomato', 'Cooking Oil'],
        preparation: ['Marinate chicken with spices', 'Coat in egg, flour, and breadcrumbs'],
        instructions: [
            'Flatten chicken thighs to even thickness.',
            'Coat in seasoned flour, then egg, then breadcrumbs.',
            'Deep-fry in hot oil until golden and cooked through.',
            'Toast burger buns with butter.',
            'Spread mayo on both bun halves.',
            'Layer lettuce, then the crispy chicken patty.',
            'Top with tomato slices.',
            'Close and serve immediately while hot and crunchy.'
        ],
        servingSuggestions: 'Serve with french fries and a dip.'
    },
    'french fries': {
        name: 'Crispy French Fries',
        prepTime: '30 minutes',
        cookTime: '15 minutes',
        serves: '2 people',
        ingredients: ['4 large potatoes', 'oil for deep frying', 'salt', 'chili powder', 'chaat masala'],
        cartIngredients: ['Potato', 'Cooking Oil'],
        preparation: ['Peel and cut into uniform sticks', 'Soak in ice water 20 minutes, pat dry'],
        instructions: [
            'Pat potatoes completely dry — moisture causes oil to splatter.',
            'Heat oil to 150°C and fry in batches 5 minutes (blanch).',
            'Remove and cool fries completely.',
            'Heat oil to 190°C.',
            'Fry again until golden and extra crispy.',
            'Drain on paper towels.',
            'Season immediately with salt, chili powder, and chaat masala.',
            'Serve at once — fries lose crunch fast.'
        ],
        servingSuggestions: 'Serve with ketchup and garlic mayo.'
    },
    'sandwich': {
        name: 'Grilled Veg Sandwich',
        prepTime: '10 minutes',
        cookTime: '5 minutes',
        serves: '2 people',
        ingredients: ['4 bread slices', 'potato', 'onion', 'tomato', 'capsicum', 'cheese slice', 'mustard', 'butter', 'chaat masala', 'salt'],
        cartIngredients: ['Bread', 'Potato', 'Onion', 'Tomato', 'Capsicum', 'Cheese', 'Butter'],
        preparation: ['Boil and mash potato', 'Slice all vegetables thin'],
        instructions: [
            'Spread butter and mustard on bread slices.',
            'Layer mashed potato, then onion, tomato, and capsicum.',
            'Sprinkle chaat masala and salt.',
            'Place cheese slice on top.',
            'Cover with second bread slice, butter side out.',
            'Grill in a sandwich toaster or press on tawa until golden.',
            'Cut diagonally.',
            'Serve hot.'
        ],
        servingSuggestions: 'Serve with ketchup and green chutney.'
    },

    // ── SNACKS ──
    'samosa': {
        name: 'Punjabi Samosa',
        prepTime: '30 minutes',
        cookTime: '20 minutes',
        serves: '4 people (8 samosas)',
        ingredients: ['2 cups maida', '3 potatoes', 'peas', 'cumin seeds', 'coriander powder', 'garam masala', 'green chilies', 'ginger', 'oil', 'salt'],
        cartIngredients: ['Maida', 'Potato', 'Cooking Oil', 'Ginger', 'Green Chili'],
        preparation: ['Boil and mash potatoes', 'Knead stiff dough with maida, oil, and salt'],
        instructions: [
            'Cook potato-peas filling with spices until dry, cool completely.',
            'Rest dough covered 20 minutes.',
            'Divide dough into balls, roll each into an oval.',
            'Cut oval in half — each half makes one samosa cone.',
            'Form cone, fill with potato mixture, seal edges firmly.',
            'Deep-fry in medium-hot oil — not too hot.',
            'Fry slowly until golden brown and crispy.',
            'Drain and serve hot.'
        ],
        servingSuggestions: 'Serve with mint chutney and tamarind chutney.'
    },
    'pakoda': {
        name: 'Onion Pakoda',
        prepTime: '10 minutes',
        cookTime: '15 minutes',
        serves: '3 people',
        ingredients: ['2 large onions', '1 cup besan', 'green chilies', 'ginger', 'curry leaves', 'carom seeds', 'chili powder', 'oil', 'salt'],
        cartIngredients: ['Onion', 'Cooking Oil', 'Green Chili', 'Ginger'],
        preparation: ['Slice onions thin', 'Mix besan with spices to thick batter'],
        instructions: [
            'Combine sliced onions with salt and mix to release moisture.',
            'Add besan, spices, chilies, and ginger to onions.',
            'Mix to form a thick, sticky batter — add minimal water.',
            'Heat oil for deep frying.',
            'Drop small clusters of batter into hot oil.',
            'Fry on medium heat until golden and crispy.',
            'Drain and season with extra chaat masala.',
            'Serve piping hot.'
        ],
        servingSuggestions: 'Serve with ketchup or green chutney on a rainy day.'
    },
    'cutlet': {
        name: 'Veg Cutlet',
        prepTime: '20 minutes',
        cookTime: '15 minutes',
        serves: '4 people',
        ingredients: ['3 potatoes', '1 cup mixed vegetables', 'breadcrumbs', 'garam masala', 'coriander', 'green chilies', 'ginger garlic paste', 'oil', 'salt'],
        cartIngredients: ['Potato', 'Mixed Vegetables', 'Bread', 'Cooking Oil'],
        preparation: ['Boil potatoes and vegetables', 'Mash together with spices'],
        instructions: [
            'Mix boiled, mashed potato-veggie mixture with all spices.',
            'Shape into flat oval or round patties.',
            'Coat each patty in breadcrumbs on all sides.',
            'Chill in fridge 10 minutes to firm up.',
            'Shallow-fry in hot oil on medium heat.',
            'Cook 3 minutes per side until golden brown.',
            'Drain on paper towels.',
            'Serve hot with chutneys.'
        ],
        servingSuggestions: 'Serve inside a burger bun or with chutney.'
    },
    'gobi 65': {
        name: 'Gobi 65',
        prepTime: '15 minutes',
        cookTime: '20 minutes',
        serves: '3 people',
        ingredients: ['1 small cauliflower', 'corn flour', 'maida', 'yogurt', 'chili powder', 'curry leaves', 'ginger garlic paste', 'food colour (optional)', 'oil', 'salt'],
        cartIngredients: ['Cauliflower', 'Maida', 'Yogurt', 'Cooking Oil', 'Garlic'],
        preparation: ['Cut cauliflower into florets', 'Make thick batter with all ingredients'],
        instructions: [
            'Coat florets well in seasoned batter.',
            'Deep-fry in hot oil until crispy and golden.',
            'Drain and set aside.',
            'In another pan, heat 1 tbsp oil.',
            'Sauté curry leaves and green chilies til fragrant.',
            'Toss in the fried gobi florets.',
            'Sprinkle a little chili powder and sauté on high heat 2 minutes.',
            'Serve immediately, garnished with lemon.'
        ],
        servingSuggestions: 'Serve as a starter with onion and lemon.'
    },

    // ── DESSERTS ──
    'gulab jamun': {
        name: 'Gulab Jamun',
        prepTime: '15 minutes',
        cookTime: '30 minutes',
        serves: '4 people (12 pieces)',
        ingredients: ['1 cup milk powder', '4 tbsp maida', '1/2 tsp baking soda', 'ghee', 'milk ', '2 cups sugar', 'rose water', 'cardamom', 'saffron'],
        cartIngredients: ['Milk', 'Maida', 'Ghee', 'Cardamom'],
        preparation: ['Make sugar syrup with rose water and cardamom, keep warm', 'Knead soft dough'],
        instructions: [
            'Mix milk powder, maida, and baking soda with melted ghee.',
            'Add milk gradually and knead into a smooth, soft dough.',
            'Rest 10 minutes, then roll into small crack-free balls.',
            'Deep-fry in medium-hot ghee, keeping the oil temperature low.',
            'Fry very slowly, rolling continuously for even colour.',
            'Fry until deep golden brown throughout.',
            'Drop immediately into warm sugar syrup.',
            'Soak at least 30 minutes before serving.'
        ],
        servingSuggestions: 'Serve warm or at room temperature garnished with pistachios.'
    },
    'rasgulla': {
        name: 'Rasgulla',
        prepTime: '20 minutes',
        cookTime: '20 minutes',
        serves: '4 people (10 pieces)',
        ingredients: ['1 litre full-fat milk', '2 tbsp lemon juice', '2 cups sugar', '4 cups water', 'rose water'],
        cartIngredients: ['Milk'],
        preparation: ['Curdle milk with lemon, drain whey through muslin cloth, hang 30 minutes'],
        instructions: [
            'Knead the chenna (paneer curds) until very smooth and soft.',
            'Divide into small equal balls with no cracks.',
            'Dissolve sugar in water in a wide pan, bring to rolling boil.',
            'Carefully drop chenna balls into boiling sugar syrup.',
            'Cover and cook on medium-high 15–18 minutes.',
            'Balls will puff up and become spongy — that is perfect.',
            'Add rose water, let cool slightly.',
            'Chill and serve.'
        ],
        servingSuggestions: 'Serve chilled with a drizzle of syrup.'
    },
    'chocolate cake': {
        name: 'Chocolate Cake',
        prepTime: '20 minutes',
        cookTime: '35 minutes',
        serves: '8 people',
        ingredients: ['2 cups maida', '1.5 cups sugar', '3/4 cup cocoa powder', '2 eggs', '1 cup buttermilk', '1 cup hot water', 'baking powder', 'baking soda', 'oil', 'vanilla', 'butter'],
        cartIngredients: ['Maida', 'Butter', 'Milk', 'Cheese'],
        preparation: ['Preheat oven 175°C', 'Grease two 9-inch cake pans'],
        instructions: [
            'Whisk dry ingredients: maida, sugar, cocoa, baking powder, soda, and salt.',
            'Whisk wet ingredients: eggs, buttermilk, oil, and vanilla.',
            'Combine wet into dry and mix until smooth.',
            'Add hot water — batter will be thin. That is correct.',
            'Pour into prepared pans evenly.',
            'Bake 30–35 minutes until a toothpick comes out clean.',
            'Cool completely before frosting.',
            'Frost with chocolate ganache and serve.'
        ],
        servingSuggestions: 'Serve with a scoop of vanilla ice cream.'
    },
    'brownie': {
        name: 'Fudgy Chocolate Brownie',
        prepTime: '15 minutes',
        cookTime: '25 minutes',
        serves: '9 pieces',
        ingredients: ['1/2 cup butter', '1 cup sugar', '2 eggs', '1/3 cup cocoa powder', '1/2 cup maida', '1/4 tsp salt', 'vanilla extract', 'chocolate chips'],
        cartIngredients: ['Butter', 'Maida', 'Chocolate'],
        preparation: ['Preheat oven 180°C', 'Line a square baking pan'],
        instructions: [
            'Melt butter completely and mix in sugar.',
            'Beat in eggs one at a time.',
            'Stir in vanilla extract.',
            'Fold in cocoa powder, maida, and salt — do not overmix.',
            'Stir in chocolate chips.',
            'Pour into pan and spread evenly.',
            'Bake 22–25 minutes — centre should be just set.',
            'Cool fully before cutting into squares.'
        ],
        servingSuggestions: 'Top with vanilla ice cream and hot chocolate sauce.'
    },
    'ice cream': {
        name: 'Homemade Vanilla Ice Cream',
        prepTime: '15 minutes + 6 hours freezing',
        cookTime: '10 minutes',
        serves: '4 people',
        ingredients: ['2 cups heavy cream', '1 cup whole milk', '3/4 cup sugar', '3 egg yolks', '2 tsp vanilla extract', 'pinch of salt'],
        cartIngredients: ['Milk', 'Cream', 'Butter'],
        preparation: ['Whisk egg yolks and sugar until pale and thick'],
        instructions: [
            'Heat milk until steaming, slowly whisk into egg mixture to temper.',
            'Pour back into pan and cook on low heat until custard coats a spoon.',
            'Strain into a bowl, stir in cream and vanilla.',
            'Cool in fridge completely.',
            'Churn in an ice-cream maker or whisk and freeze 2 hours.',
            'Whisk again to break ice crystals.',
            'Freeze another 4 hours until firm.',
            'Scoop and serve.'
        ],
        servingSuggestions: 'Top with chocolate sauce, nuts, or fresh berries.'
    },
    'falooda': {
        name: 'Falooda',
        prepTime: '20 minutes',
        cookTime: '5 minutes',
        serves: '2 people',
        ingredients: ['1/2 cup vermicelli', 'basil seeds (sabja)', 'rose syrup', '2 cups chilled milk', 'vanilla ice cream', 'jelly cubes', 'nuts and cherries'],
        cartIngredients: ['Milk'],
        preparation: ['Soak basil seeds in water 15 minutes until swollen', 'Boil vermicelli and rinse cold'],
        instructions: [
            'Layer rose syrup at the bottom of a tall glass.',
            'Add the cooked vermicelli over the syrup.',
            'Spoon the bloomed basil seeds on top.',
            'Place jelly cubes over the basil seeds.',
            'Pour chilled milk slowly over everything.',
            'Top with a generous scoop of vanilla ice cream.',
            'Garnish with chopped nuts and a cherry.',
            'Serve immediately with a long spoon and straw.'
        ],
        servingSuggestions: 'Serve chilled as a festive or summer dessert.'
    },

    // ── SOUTH INDIAN EXTRAS ──
    'rava dosa': {
        name: 'Rava Dosa', prepTime: '10 minutes', cookTime: '15 minutes', serves: '3 people',
        ingredients: ['1 cup semolina (rava)', '1/4 cup rice flour', '1/4 cup maida', 'onion', 'green chilies', 'cumin seeds', 'ginger', 'oil', 'salt', '2.5 cups water'],
        cartIngredients: ['Semolina (Rava)', 'Onion', 'Green Chili', 'Cooking Oil'],
        preparation: ['Mix rava, rice flour, maida with water to thin batter, rest 20 mins', 'Add onion, cumin, chilies, ginger'],
        instructions: [
            'Heat tawa on high; pour batter from edges inward (don\'t spread — pour like net).',
            'Drizzle oil around edges.',
            'Cook until bottom turns crispy and golden.',
            'Fold and serve immediately.'
        ],
        servingSuggestions: 'Serve with coconut chutney and sambar.'
    },
    'onion dosa': {
        name: 'Onion Dosa', prepTime: '20 minutes', cookTime: '10 minutes', serves: '3 people',
        ingredients: ['2 cups dosa batter', '2 large onions (finely chopped)', 'green chilies', 'coriander', 'oil', 'salt'],
        cartIngredients: ['Onion', 'Green Chili', 'Cooking Oil'],
        preparation: ['Mix batter with salt', 'Chop onions and chilies fine'],
        instructions: [
            'Pour batter on hot tawa and spread into a circle.',
            'Immediately scatter chopped onions, chilies, and coriander on top.',
            'Drizzle oil around the edges.',
            'Press lightly so onions stick to dosa.',
            'Cook until base is golden, fold, and serve.'
        ],
        servingSuggestions: 'Serve with coconut chutney.'
    },
    'ghee roast': {
        name: 'Ghee Roast Dosa', prepTime: '20 minutes', cookTime: '10 minutes', serves: '3 people',
        ingredients: ['2 cups dosa batter', '3 tbsp ghee per dosa', 'salt'],
        cartIngredients: ['Ghee', 'Cooking Oil'],
        preparation: ['Ferment batter overnight', 'Keep ghee ready'],
        instructions: [
            'Heat tawa on medium-high, pour batter and spread thin.',
            'Drizzle 1.5 tbsp ghee around edges and on top.',
            'When edges lift and bottom turns deep golden add remaining ghee.',
            'Fold and serve immediately. The key is generous ghee and high heat.'
        ],
        servingSuggestions: 'Serve with chutney — no sambar needed, ghee is enough!'
    },
    'poori masala': {
        name: 'Poori Masala', prepTime: '20 minutes', cookTime: '20 minutes', serves: '4 people',
        ingredients: ['2 cups wheat flour', '3 potatoes', '1 onion', 'green chilies', 'mustard seeds', 'turmeric', 'curry leaves', 'oil', 'salt'],
        cartIngredients: ['Wheat Flour', 'Potato', 'Onion', 'Green Chili', 'Cooking Oil'],
        preparation: ['Knead stiff dough with wheat flour and salt', 'Boil and roughly mash potatoes'],
        instructions: [
            'For masala: heat oil, splutter mustard seeds, add curry leaves, onion, chilies.',
            'Add turmeric, mashed potato, salt — mix and set aside.',
            'Roll dough into small rounds 4 inches across.',
            'Deep-fry pooris in hot oil — they should puff immediately.',
            'Drain and serve with masala.'
        ],
        servingSuggestions: 'Serve piping hot with potato masala.'
    },
    'tomato uttapam': {
        name: 'Tomato Uttapam', prepTime: '5 minutes', cookTime: '10 minutes', serves: '3 people',
        ingredients: ['2 cups idli batter', '2 tomatoes (finely sliced)', 'onion', 'green chilies', 'coriander', 'oil', 'salt'],
        cartIngredients: ['Tomato', 'Onion', 'Cooking Oil'],
        preparation: ['Chop all toppings fine'],
        instructions: [
            'Pour a thick ladle of batter on a greased tawa — do not spread thin.',
            'Place tomato slices, onion, and chilies on top and press gently.',
            'Drizzle oil around edges.',
            'Cover and cook 3 minutes on medium heat.',
            'Flip carefully and cook 1 minute more.',
            'Serve thick and soft.'
        ],
        servingSuggestions: 'Serve with coconut chutney and sambar.'
    },
    'onion uttapam': {
        name: 'Onion Uttapam', prepTime: '5 minutes', cookTime: '10 minutes', serves: '3 people',
        ingredients: ['2 cups idli batter', '2 large onions (rings or chopped)', 'green chilies', 'coriander', 'oil', 'salt'],
        cartIngredients: ['Onion', 'Green Chili', 'Cooking Oil'],
        preparation: ['Slice onions into rings or fine chop'],
        instructions: [
            'Pour thick batter on oiled tawa.',
            'Press onion rings and chilies on surface.',
            'Drizzle oil around edges.',
            'Cover and cook on medium heat 3 minutes.',
            'Flip and cook 1 minute.',
            'Serve hot and thick.'
        ],
        servingSuggestions: 'Best with tomato chutney.'
    },

    // ── BIRYANI / RICE EXTRAS ──
    'paneer biryani': {
        name: 'Paneer Biryani', prepTime: '30 minutes', cookTime: '40 minutes', serves: '4 people',
        ingredients: ['2 cups basmati rice', '250g paneer (cubed)', 'onion', 'tomato', 'yogurt', 'biryani masala', 'mint', 'saffron', 'ghee', 'oil', 'salt'],
        cartIngredients: ['Basmati Rice', 'Paneer', 'Onion', 'Tomato', 'Yogurt', 'Ghee'],
        preparation: ['Soak rice 20 mins', 'Marinate paneer in yogurt and spices'],
        instructions: [
            'Fry onions until golden, add tomato and masala.',
            'Add marinated paneer and cook 5 minutes.',
            'Layer rice and paneer gravy alternately in a pot.',
            'Add saffron milk and ghee on top.',
            'Seal and cook dum 15 minutes on low heat.'
        ],
        servingSuggestions: 'Serve with raita and papad.'
    },
    'schezwan fried rice': {
        name: 'Schezwan Fried Rice', prepTime: '15 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['2 cups cooked rice', '3 tbsp schezwan sauce', 'capsicum', 'carrot', 'spring onions', 'garlic', 'soy sauce', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Basmati Rice', 'Capsicum', 'Carrot', 'Cooking Oil'],
        preparation: ['Use cold day-old rice', 'Chop veggies fine'],
        instructions: [
            'Heat oil in wok on high, sauté garlic.',
            'Add vegetables and stir-fry 2 minutes.',
            'Add cold rice and toss on high heat.',
            'Add schezwan sauce, soy sauce, salt, and pepper.',
            'Toss vigorously for 3 minutes until smoky.',
            'Garnish with spring onions.'
        ],
        servingSuggestions: 'Serve with Gobi Manchurian.'
    },
    'jeera rice': {
        name: 'Jeera Rice', prepTime: '15 minutes', cookTime: '20 minutes', serves: '3 people',
        ingredients: ['1.5 cups basmati rice', '2 tsp cumin seeds', '1 bay leaf', '2 cloves', 'ghee', 'salt', '3 cups water'],
        cartIngredients: ['Basmati Rice', 'Ghee'],
        preparation: ['Soak basmati rice 15 minutes, drain'],
        instructions: [
            'Heat ghee in a pot, add cumin seeds — let them splutter.',
            'Add bay leaf and cloves.',
            'Add drained rice and sauté 2 minutes.',
            'Add 3 cups water and salt, bring to boil.',
            'Cover and cook on low heat 12 minutes.',
            'Rest 5 minutes and fluff with fork.'
        ],
        servingSuggestions: 'Pair with any dal or gravy dish.'
    },
    'lemon rice': {
        name: 'Lemon Rice', prepTime: '5 minutes', cookTime: '10 minutes', serves: '3 people',
        ingredients: ['2 cups cooked rice', '2 lemons (juice)', 'mustard seeds', 'curry leaves', 'turmeric', 'green chilies', 'groundnuts', 'oil', 'salt'],
        cartIngredients: ['Basmati Rice', 'Cooking Oil'],
        preparation: ['Cool the cooked rice completely'],
        instructions: [
            'Heat oil, splutter mustard seeds.',
            'Add groundnuts and fry until golden.',
            'Add curry leaves, green chilies, and turmeric.',
            'Add cooked rice and mix gently on low heat.',
            'Pour lemon juice over rice and toss well.',
            'Adjust salt and serve immediately.'
        ],
        servingSuggestions: 'Serve with pickle and papad.'
    },
    'curd rice': {
        name: 'Curd Rice', prepTime: '5 minutes', cookTime: '5 minutes', serves: '3 people',
        ingredients: ['2 cups cooked rice', '1.5 cups curd', 'mustard seeds', 'green chilies', 'curry leaves', 'ginger', 'pomegranate seeds', 'oil', 'salt'],
        cartIngredients: ['Basmati Rice', 'Curd', 'Cooking Oil'],
        preparation: ['Cool rice and mash slightly', 'Beat curd smooth'],
        instructions: [
            'Mix mashed rice with curd and salt — it should be creamy.',
            'Add a splash of milk if too thick.',
            'Heat oil, splutter mustard seeds, add chilies, curry leaves, ginger.',
            'Pour tempering over curd rice and mix.',
            'Chill in fridge 15 minutes.',
            'Garnish with pomegranate and serve cold.'
        ],
        servingSuggestions: 'Serve chilled with pickle — perfect summer meal.'
    },

    // ── NORTH INDIAN EXTRAS ──
    'chicken tikka masala': {
        name: 'Chicken Tikka Masala', prepTime: '2 hours', cookTime: '30 minutes', serves: '3 people',
        ingredients: ['500g chicken', 'yogurt', 'tandoori masala', 'tomatoes', 'onion', 'cream', 'kasuri methi', 'butter', 'ginger garlic paste', 'salt'],
        cartIngredients: ['Chicken', 'Yogurt', 'Tomato', 'Onion', 'Butter'],
        preparation: ['Marinate chicken with yogurt, tandoori masala, lemon 2 hours', 'Grill or pan-fry until charred'],
        instructions: [
            'Make onion-tomato gravy in butter with ginger garlic paste.',
            'Add tikka masala powder and cook until oil separates.',
            'Pour in cream and simmer to a rich sauce.',
            'Add grilled chicken tikka pieces.',
            'Simmer 8 minutes so chicken absorbs sauce.',
            'Crush kasuri methi and stir in.',
            'Garnish with cream swirl.'
        ],
        servingSuggestions: 'Serve with butter naan.'
    },
    'paneer tikka': {
        name: 'Paneer Tikka', prepTime: '1 hour', cookTime: '15 minutes', serves: '3 people',
        ingredients: ['250g paneer (cubed)', 'capsicum', 'onion', 'yogurt', 'tikka masala', 'chili powder', 'lemon juice', 'oil', 'salt'],
        cartIngredients: ['Paneer', 'Capsicum', 'Onion', 'Yogurt', 'Cooking Oil'],
        preparation: ['Marinate paneer, capsicum, onion in spiced yogurt 1 hour'],
        instructions: [
            'Thread marinated paneer and veggies onto skewers.',
            'Grill on a griddle with oil on high heat.',
            'Cook each side 2–3 minutes until charred patches appear.',
            'Baste with butter mid-way.',
            'Serve sizzling with lemon wedge.'
        ],
        servingSuggestions: 'Serve as a starter with mint chutney.'
    },
    'dal makhani': {
        name: 'Dal Makhani', prepTime: '8 hours', cookTime: '1 hour', serves: '4 people',
        ingredients: ['1 cup black urad dal', '1/4 cup kidney beans', 'tomatoes', 'onion', 'ginger garlic paste', 'butter', 'cream', 'garam masala', 'salt'],
        cartIngredients: ['Urad Dal', 'Tomato', 'Onion', 'Butter'],
        preparation: ['Soak dal and beans overnight', 'Pressure cook 6 whistles until very soft'],
        instructions: [
            'Heat butter, sauté onion and ginger garlic paste.',
            'Add tomatoes and cook until thick masala forms.',
            'Add garam masala and salt.',
            'Add cooked dal and beans with cooking water.',
            'Simmer on low heat 30 minutes stirring frequently.',
            'Add a generous splash of cream.',
            'Final simmer 5 minutes — dal should coat the back of a spoon.'
        ],
        servingSuggestions: 'Serve with butter naan or jeera rice.'
    },
    'tandoori chicken': {
        name: 'Tandoori Chicken', prepTime: '4 hours', cookTime: '30 minutes', serves: '3 people',
        ingredients: ['500g chicken (bone-in)', 'yogurt', 'red chili powder', 'tandoori masala', 'lemon', 'ginger garlic paste', 'oil', 'food colour (optional)', 'salt'],
        cartIngredients: ['Chicken', 'Yogurt', 'Cooking Oil'],
        preparation: ['Score chicken deeply', 'Marinate in yogurt, spices, lemon — minimum 4 hours or overnight'],
        instructions: [
            'Preheat oven to 220°C or use a grill.',
            'Place chicken on a wire rack over a baking tray.',
            'Brush with oil.',
            'Roast 20 minutes, turn over, baste again.',
            'Roast another 10 minutes until charred at edges.',
            'Rest 5 minutes before serving.'
        ],
        servingSuggestions: 'Serve with mint chutney, onion rings, and lemon.'
    },
    'aloo gobi': {
        name: 'Aloo Gobi', prepTime: '10 minutes', cookTime: '25 minutes', serves: '3 people',
        ingredients: ['2 potatoes (cubed)', '1 small cauliflower (florets)', 'onion', 'tomato', 'turmeric', 'coriander powder', 'cumin seeds', 'oil', 'salt', 'coriander leaves'],
        cartIngredients: ['Potato', 'Cauliflower', 'Onion', 'Tomato', 'Cooking Oil'],
        preparation: ['Cut potato and cauliflower into similar sized pieces'],
        instructions: [
            'Heat oil, splutter cumin seeds.',
            'Add onion and sauté until golden.',
            'Add tomato, turmeric, coriander powder — cook until oil separates.',
            'Add potato and cauliflower, toss to coat masala.',
            'Add 1/4 cup water, cover, cook on medium 15 minutes.',
            'Uncover, cook dry until lightly browned.',
            'Garnish with coriander.'
        ],
        servingSuggestions: 'Serve with roti or paratha.'
    },

    // ── CHINESE EXTRAS ──
    'hakka noodles': {
        name: 'Hakka Noodles', prepTime: '15 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['200g noodles', 'cabbage', 'carrot', 'capsicum', 'spring onions', 'garlic', 'soy sauce', 'vinegar', 'oil', 'pepper', 'salt'],
        cartIngredients: ['Noodles', 'Cabbage', 'Carrot', 'Capsicum', 'Cooking Oil'],
        preparation: ['Boil noodles 90%, rinse in cold water', 'Slice vegetables thin'],
        instructions: [
            'Heat oil in wok on high, sauté garlic.',
            'Add vegetables, stir-fry 3 minutes on high heat.',
            'Add noodles, pour soy sauce and vinegar.',
            'Season with pepper and salt.',
            'Toss continuously on high flame 3 minutes.',
            'Garnish with spring onions.'
        ],
        servingSuggestions: 'Serve with Gobi or Chicken Manchurian.'
    },
    'schezwan noodles': {
        name: 'Schezwan Noodles', prepTime: '15 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['200g noodles', '3 tbsp schezwan sauce', 'capsicum', 'carrot', 'onion', 'garlic', 'soy sauce', 'oil', 'pepper', 'salt'],
        cartIngredients: ['Noodles', 'Capsicum', 'Carrot', 'Onion', 'Cooking Oil'],
        preparation: ['Boil noodles 90%, rinse in cold water'],
        instructions: [
            'Heat oil in wok, sauté garlic until aromatic.',
            'Add vegetables and stir-fry on high heat 2 minutes.',
            'Add boiled noodles and toss.',
            'Add schezwan sauce, soy sauce, salt, and pepper.',
            'Toss on high heat 3 minutes until coated and smoky.',
            'Serve immediately.'
        ],
        servingSuggestions: 'Serve with chili chicken or chili paneer.'
    },
    'veg manchurian': {
        name: 'Veg Manchurian', prepTime: '20 minutes', cookTime: '20 minutes', serves: '3 people',
        ingredients: ['2 cups mixed vegetables (cabbage, carrot, capsicum)', 'corn flour', 'maida', 'ginger garlic paste', 'soy sauce', 'chili sauce', 'spring onions', 'oil', 'salt'],
        cartIngredients: ['Cabbage', 'Carrot', 'Capsicum', 'Cooking Oil'],
        preparation: ['Grate and mix veggies with corn flour, maida, and salt into firm balls'],
        instructions: [
            'Deep-fry veggie balls until crispy golden.',
            'Heat 2 tbsp oil, sauté ginger garlic paste.',
            'Add soy sauce, chili sauce, and a little water.',
            'Simmer until sauce thickens.',
            'Add fried veggie balls and toss to coat.',
            'Garnish with spring onions.'
        ],
        servingSuggestions: 'Serve as starter or with fried rice.'
    },
    'chicken manchurian': {
        name: 'Chicken Manchurian', prepTime: '20 minutes', cookTime: '25 minutes', serves: '3 people',
        ingredients: ['350g boneless chicken (diced)', 'corn flour', 'egg', 'soy sauce', 'chili sauce', 'capsicum', 'ginger garlic paste', 'spring onions', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Chicken', 'Capsicum', 'Cooking Oil'],
        preparation: ['Marinate chicken with corn flour, egg, salt, pepper'],
        instructions: [
            'Deep-fry chicken until crispy golden, set aside.',
            'Heat 2 tbsp oil, sauté ginger garlic paste.',
            'Add capsicum and stir-fry 1 minute.',
            'Add soy sauce, chili sauce, and a small splash of water.',
            'Add fried chicken and toss well on high heat.',
            'Garnish with spring onions.'
        ],
        servingSuggestions: 'Serve with egg fried rice.'
    },
    'chili chicken': {
        name: 'Chili Chicken', prepTime: '30 minutes', cookTime: '20 minutes', serves: '3 people',
        ingredients: ['350g boneless chicken', 'corn flour', 'egg', 'green chilies', 'capsicum', 'onion', 'soy sauce', 'vinegar', 'garlic', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Chicken', 'Capsicum', 'Onion', 'Cooking Oil'],
        preparation: ['Marinate chicken with soy, corn flour, egg — 30 minutes'],
        instructions: [
            'Deep-fry marinated chicken until crispy.',
            'In a wok, sauté garlic, slit green chilies, onion, and capsicum on high heat.',
            'Add soy sauce, vinegar, and a pinch of sugar.',
            'Add fried chicken and toss on high heat.',
            'Check seasoning.',
            'Serve dry or with a little sauce.'
        ],
        servingSuggestions: 'Serve as starter or with fried rice.'
    },
    'chili paneer': {
        name: 'Chili Paneer', prepTime: '15 minutes', cookTime: '20 minutes', serves: '3 people',
        ingredients: ['250g paneer (cubed)', 'corn flour', 'capsicum', 'onion', 'green chilies', 'soy sauce', 'chili sauce', 'ginger garlic paste', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Paneer', 'Capsicum', 'Onion', 'Cooking Oil'],
        preparation: ['Coat paneer in corn flour, salt, and pepper', 'Shallow-fry until golden'],
        instructions: [
            'Sauté ginger garlic paste in oil on high heat.',
            'Add onion, capsicum, slit green chilies — stir-fry 2 minutes.',
            'Add soy sauce and chili sauce.',
            'Add fried paneer cubes and toss to coat.',
            'Cook 2 minutes on high heat.',
            'Serve sizzling hot.'
        ],
        servingSuggestions: 'Serve as starter or with noodles.'
    },
    'spring rolls': {
        name: 'Crispy Spring Rolls', prepTime: '20 minutes', cookTime: '15 minutes', serves: '3 people',
        ingredients: ['8 spring roll sheets', 'cabbage (shredded)', 'carrot (grated)', 'capsicum', 'spring onions', 'soy sauce', 'ginger garlic paste', 'oil', 'salt', 'pepper'],
        cartIngredients: ['Cabbage', 'Carrot', 'Capsicum', 'Cooking Oil'],
        preparation: ['Stir-fry filling veggies with soy sauce, cool completely'],
        instructions: [
            'Place spring roll sheet on flat surface.',
            'Put 2 tbsp filling in the center.',
            'Fold sides inward, roll tightly.',
            'Seal edge with flour-water paste.',
            'Deep-fry in hot oil until golden and crispy.',
            'Drain and serve at once.'
        ],
        servingSuggestions: 'Serve with sweet chili sauce.'
    },

    // ── FAST FOOD EXTRAS ──
    'double cheese burger': {
        name: 'Double Cheese Burger', prepTime: '20 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['2 burger buns', '4 burger patties (2 per burger)', '4 cheese slices', 'tomato', 'onion', 'lettuce', 'gherkins', 'special sauce', 'butter'],
        cartIngredients: ['Bread', 'Tomato', 'Onion', 'Cheese', 'Butter'],
        preparation: ['Pan-fry patties seasoned with salt and pepper'],
        instructions: [
            'Toast buns with butter until golden.',
            'Place first patty on bun, top with cheese slice.',
            'Stack second patty immediately and add second cheese slice.',
            'Layer lettuce, tomato, onion, gherkins.',
            'Spread special sauce on top bun.',
            'Close and serve immediately.'
        ],
        servingSuggestions: 'Serve with cheese fries.'
    },
    'cheese fries': {
        name: 'Cheese Fries', prepTime: '15 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['4 large potatoes', 'oil for frying', 'salt', '1 cup cheddar cheese sauce', 'jalapeños (optional)', 'spring onions'],
        cartIngredients: ['Potato', 'Cheese', 'Cooking Oil'],
        preparation: ['Cut potatoes into fries, soak 20 minutes, pat dry'],
        instructions: [
            'Double-fry potatoes: first at 150°C (blanch), cool, then at 190°C (crisp).',
            'Make cheese sauce: melt butter, whisk flour, add milk, melt grated cheese.',
            'Season fries immediately with salt.',
            'Pour hot cheese sauce over fries.',
            'Top with jalapeños and spring onions.'
        ],
        servingSuggestions: 'Serve immediately before cheese sets.'
    },
    'chicken nuggets': {
        name: 'Chicken Nuggets', prepTime: '20 minutes', cookTime: '15 minutes', serves: '3 people',
        ingredients: ['300g chicken breast', 'breadcrumbs', 'egg', 'maida', 'garlic powder', 'paprika', 'salt', 'pepper', 'oil'],
        cartIngredients: ['Chicken', 'Bread', 'Cooking Oil'],
        preparation: ['Cut chicken into bite-sized pieces', 'Season with garlic powder, paprika, salt, pepper'],
        instructions: [
            'Dust chicken pieces in seasoned maida.',
            'Dip in beaten egg.',
            'Coat in breadcrumbs pressing firmly.',
            'Deep-fry in hot oil until golden (3–4 minutes).',
            'Drain on paper towels.',
            'Serve hot with dips.'
        ],
        servingSuggestions: 'Serve with ketchup or honey mustard dip.'
    },
    'hot dog': {
        name: 'Classic Hot Dog', prepTime: '10 minutes', cookTime: '10 minutes', serves: '2 people',
        ingredients: ['2 hot dog buns', '2 chicken/pork sausages', 'mustard sauce', 'ketchup', 'onion (chopped)', 'cheese sauce', 'butter'],
        cartIngredients: ['Bread', 'Onion', 'Cheese', 'Butter'],
        preparation: ['Grill or pan-fry sausages until charred and cooked through'],
        instructions: [
            'Slice buns lengthwise without cutting all the way through.',
            'Toast buns with butter.',
            'Place hot sausage in bun.',
            'Drizzle mustard and ketchup.',
            'Top with chopped onions and cheese sauce.',
            'Serve immediately.'
        ],
        servingSuggestions: 'Serve with fries and a cold drink.'
    },
    'veg sandwich': {
        name: 'Veg Sandwich', prepTime: '10 minutes', cookTime: '5 minutes', serves: '2 people',
        ingredients: ['4 bread slices', 'cucumber', 'tomato', 'onion', 'lettuce', 'cheese slice', 'green chutney', 'mustard', 'butter', 'chaat masala'],
        cartIngredients: ['Bread', 'Cucumber', 'Tomato', 'Onion', 'Butter'],
        preparation: ['Slice all vegetables thin'],
        instructions: [
            'Spread green chutney on one slice and mustard on other.',
            'Layer lettuce, cucumber, tomato, onion, and cheese.',
            'Sprinkle chaat masala.',
            'Close sandwich, press and cut diagonally.',
            'Toast on a pan with butter for a grilled version.'
        ],
        servingSuggestions: 'Serve with ketchup.'
    },
    'chicken sandwich': {
        name: 'Chicken Sandwich', prepTime: '20 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['4 bread slices', '200g chicken breast', 'lettuce', 'tomato', 'onion', 'mayonnaise', 'mustard', 'butter', 'salt', 'pepper'],
        cartIngredients: ['Bread', 'Chicken', 'Tomato', 'Onion', 'Butter'],
        preparation: ['Season and grill chicken, slice thin'],
        instructions: [
            'Spread mayo and mustard on bread.',
            'Layer lettuce, sliced grilled chicken, tomato, and onion.',
            'Season with salt and pepper.',
            'Close, press, and grill with butter until golden.',
            'Cut diagonally and serve.'
        ],
        servingSuggestions: 'Serve with fries or soup.'
    },
    'club sandwich': {
        name: 'Club Sandwich', prepTime: '15 minutes', cookTime: '10 minutes', serves: '2 people',
        ingredients: ['6 bread slices (3 per sandwich)', 'chicken breast', 'bacon or ham', 'lettuce', 'tomato', 'cucumber', 'mayonnaise', 'mustard', 'cheese', 'butter'],
        cartIngredients: ['Bread', 'Chicken', 'Tomato', 'Cheese', 'Butter'],
        preparation: ['Toast bread', 'Grill and slice chicken'],
        instructions: [
            'Spread mayo on slice 1, layer lettuce, chicken, and tomato.',
            'Place slice 2, spread mustard, layer cheese, ham, cucumber.',
            'Top with slice 3.',
            'Secure with toothpick through center.',
            'Cut diagonally into 4 triangles.'
        ],
        servingSuggestions: 'Serve with coleslaw and fries.'
    },

    // ── ARABIAN / GRILL EXTRAS ──
    'shawarma roll': {
        name: 'Shawarma Roll', prepTime: '2 hours', cookTime: '20 minutes', serves: '2 people',
        ingredients: ['2 rumali rotis', '250g chicken strips', 'garlic sauce', 'pickled veggies', 'cabbage', 'cumin', 'paprika', 'lemon juice', 'oil'],
        cartIngredients: ['Chicken', 'Cabbage', 'Cooking Oil'],
        preparation: ['Marinate chicken with cumin, paprika, lemon — 2 hours'],
        instructions: [
            'Cook marinated chicken in pan until cooked through and lightly charred.',
            'Warm rumali roti on tawa.',
            'Spread garlic sauce down the center.',
            'Add shredded chicken, pickled veggies, and cabbage.',
            'Roll tightly and wrap bottom in a foil.',
            'Grill pressed for 1 minute and serve immediately.'
        ],
        servingSuggestions: 'Serve with extra garlic sauce on the side.'
    },
    'falafel wrap': {
        name: 'Falafel Wrap', prepTime: '8 hours', cookTime: '20 minutes', serves: '2 people',
        ingredients: ['1 cup chickpeas', 'garlic', 'parsley', 'cumin', 'coriander', 'maida', 'pita bread', 'tahini', 'tomato', 'cucumber', 'lettuce', 'oil'],
        cartIngredients: ['Kabuli Chana', 'Tomato', 'Cucumber', 'Cooking Oil'],
        preparation: ['Soak chickpeas overnight, blend coarse with herbs and spices'],
        instructions: [
            'Shape chickpea mix into small patties.',
            'Deep-fry until crispy and dark golden.',
            'Warm pita bread.',
            'Spread tahini sauce inside.',
            'Add falafel, tomato, cucumber, and lettuce.',
            'Roll tightly and serve.'
        ],
        servingSuggestions: 'Serve with hummus and tahini.'
    },
    'chicken kebab': {
        name: 'Chicken Kebab', prepTime: '2 hours', cookTime: '20 minutes', serves: '3 people',
        ingredients: ['500g chicken (minced or chunks)', 'yogurt', 'garam masala', 'ginger garlic paste', 'lemon', 'oil', 'chili powder', 'salt', 'coriander'],
        cartIngredients: ['Chicken', 'Yogurt', 'Cooking Oil'],
        preparation: ['Marinate chicken with all spices minimum 2 hours'],
        instructions: [
            'Thread chicken onto skewers.',
            'Grill or pan-fry on high heat.',
            'Cook each side 3–4 minutes until charred and cooked.',
            'Baste with oil while grilling.',
            'Rest 2 minutes before serving.',
            'Squeeze lemon over top.'
        ],
        servingSuggestions: 'Serve with mint chutney and onion rings.'
    },
    'mutton kebab': {
        name: 'Mutton Kebab (Seekh)', prepTime: '2 hours', cookTime: '20 minutes', serves: '3 people',
        ingredients: ['500g mutton mince', 'onion', 'ginger garlic paste', 'cumin', 'garam masala', 'chili powder', 'coriander leaves', 'oil', 'salt'],
        cartIngredients: ['Cooking Oil'],
        preparation: ['Mix all ingredients with mutton mince and refrigerate 2 hours'],
        instructions: [
            'Wet hands and shape mince around flat skewers into long sausage shape.',
            'Grill on a charcoal grill or heavy griddle on high heat.',
            'Rotate every 2 minutes for even charring.',
            'Cook 10–12 minutes total.',
            'Let fat drip and edges char for authentic flavor.',
            'Rest briefly before serving.'
        ],
        servingSuggestions: 'Serve with rumali roti and green chutney.'
    },
    'grilled chicken': {
        name: 'Whole Grilled Chicken', prepTime: '4 hours', cookTime: '1 hour', serves: '4 people',
        ingredients: ['1 whole chicken', 'olive oil', 'garlic', 'paprika', 'cumin', 'oregano', 'lemon', 'salt', 'pepper'],
        cartIngredients: ['Chicken', 'Olive Oil'],
        preparation: ['Score chicken all over', 'Marinate in lemon, garlic, herbs 4+ hours'],
        instructions: [
            'Preheat oven to 200°C or set up grill.',
            'Brush chicken generously with herb oil.',
            'Place breast-side up on rack.',
            'Roast 45–55 minutes until juices run clear.',
            'Baste every 15 minutes.',
            'Rest 10 minutes before carving.'
        ],
        servingSuggestions: 'Serve with garlic bread and salad.'
    },
    'chicken alfaham': {
        name: 'Chicken Alfaham (Arabic Grilled Chicken)', prepTime: '4 hours', cookTime: '45 minutes', serves: '4 people',
        ingredients: ['1 whole chicken', 'yogurt', 'saffron', 'lemon', 'Arabic spices (kabsa masala)', 'cardamom', 'coriander', 'garlic', 'oil', 'salt'],
        cartIngredients: ['Chicken', 'Yogurt', 'Cardamom', 'Cooking Oil'],
        preparation: ['Marinate chicken in spiced yogurt and saffron overnight'],
        instructions: [
            'Preheat grill or oven to 210°C.',
            'Place marinated chicken on rack.',
            'Grill on charcoal or high heat until skin is deeply charred.',
            'Turn over halfway through.',
            'Cook until juices run clear.',
            'Rest 5 minutes before serving.'
        ],
        servingSuggestions: 'Serve with Mandi rice, salad, and garlic sauce.'
    },

    // ── ITALIAN EXTRAS ──
    'penne pasta': {
        name: 'Penne Pasta (Garlic Herb)', prepTime: '10 minutes', cookTime: '20 minutes', serves: '2 people',
        ingredients: ['250g penne', '4 garlic cloves', 'olive oil', 'parsley', 'chili flakes', 'parmesan', 'pasta water', 'salt'],
        cartIngredients: ['Pasta', 'Olive Oil', 'Cheese', 'Garlic'],
        preparation: ['Boil penne al dente, reserve 1/2 cup pasta water'],
        instructions: [
            'Heat olive oil low, add sliced garlic until golden — do not burn.',
            'Add chili flakes and parsley.',
            'Remove from heat briefly, add pasta.',
            'Toss well adding pasta water to create a light sauce.',
            'Add parmesan and toss.',
            'Serve immediately.'
        ],
        servingSuggestions: 'Serve with garlic bread.'
    },
    'white sauce pasta': {
        name: 'White Sauce Pasta (Béchamel)', prepTime: '10 minutes', cookTime: '20 minutes', serves: '2 people',
        ingredients: ['250g penne or fusilli', '2 cups milk', '3 tbsp butter', '3 tbsp maida', 'cheese', 'capsicum', 'corn', 'oregano', 'chili flakes', 'salt'],
        cartIngredients: ['Pasta', 'Milk', 'Butter', 'Cheese', 'Capsicum'],
        preparation: ['Boil pasta al dente'],
        instructions: [
            'Melt butter, whisk in flour — cook 1 minute.',
            'Pour milk slowly while whisking to avoid lumps.',
            'Cook until thick and creamy.',
            'Stir in cheese until melted.',
            'Add sautéed capsicum and corn.',
            'Season with oregano, chili flakes, salt.',
            'Toss in pasta, serve hot.'
        ],
        servingSuggestions: 'Serve with garlic bread.'
    },
    'veg pizza': {
        name: 'Veg Pizza', prepTime: '30 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['1 pizza base', '1/2 cup pizza sauce', '1 cup mozzarella', 'capsicum', 'onion', 'tomato', 'olives', 'corn', 'oregano', 'chili flakes', 'olive oil'],
        cartIngredients: ['Tomato', 'Capsicum', 'Onion', 'Cheese', 'Olive Oil'],
        preparation: ['Preheat oven 210°C', 'Slice all vegetables thin'],
        instructions: [
            'Spread pizza sauce on base, leaving edges.',
            'Scatter mozzarella over sauce.',
            'Arrange vegetables evenly on top.',
            'Drizzle olive oil.',
            'Bake 12–14 minutes until cheese bubbles and crust is crisp.',
            'Sprinkle oregano and chili flakes after baking.'
        ],
        servingSuggestions: 'Serve with garlic dip.'
    },
    'chicken pizza': {
        name: 'Chicken Pizza', prepTime: '30 minutes', cookTime: '15 minutes', serves: '2 people',
        ingredients: ['1 pizza base', 'pizza sauce', 'mozzarella', '150g cooked chicken (shredded or diced)', 'capsicum', 'onion', 'bbq sauce', 'oregano', 'olive oil'],
        cartIngredients: ['Chicken', 'Tomato', 'Capsicum', 'Onion', 'Cheese', 'Olive Oil'],
        preparation: ['Preheat oven 210°C', 'Cook chicken with bbq sauce'],
        instructions: [
            'Spread pizza sauce, then half the cheese on base.',
            'Add chicken, capsicum, and onion.',
            'Drizzle bbq sauce over toppings.',
            'Cover with remaining cheese.',
            'Bake 12–15 minutes until golden and bubbly.',
            'Add oregano and slice to serve.'
        ],
        servingSuggestions: 'Serve with coleslaw.'
    },
    'garlic bread': {
        name: 'Garlic Bread', prepTime: '5 minutes', cookTime: '10 minutes', serves: '4 people',
        ingredients: ['1 baguette or ciabatta', '4 tbsp butter (softened)', '4 garlic cloves (minced)', 'parsley (chopped)', 'salt'],
        cartIngredients: ['Bread', 'Butter', 'Garlic'],
        preparation: ['Mix softened butter with garlic, parsley, and salt'],
        instructions: [
            'Slice bread in half lengthwise or in diagonal slices.',
            'Spread garlic butter generously on cut sides.',
            'Wrap in foil and bake at 180°C for 10 minutes.',
            'Open foil last 3 minutes for a crispy top.',
            'Serve warm.'
        ],
        servingSuggestions: 'Pair with pasta, pizza, or soup.'
    },
    'cheese garlic bread': {
        name: 'Cheese Garlic Bread', prepTime: '5 minutes', cookTime: '10 minutes', serves: '4 people',
        ingredients: ['1 baguette', '4 tbsp butter', '4 garlic cloves (minced)', 'parsley', '1 cup mozzarella (grated)', 'chili flakes', 'salt'],
        cartIngredients: ['Bread', 'Butter', 'Garlic', 'Cheese'],
        preparation: ['Mix garlic butter with parsley'],
        instructions: [
            'Slice bread and spread garlic butter.',
            'Top with generous mozzarella and chili flakes.',
            'Bake at 200°C for 8–10 minutes until cheese melts and bubbles.',
            'Broil last 2 minutes for golden cheese.',
            'Serve immediately while cheese is gooey.'
        ],
        servingSuggestions: 'Best with pasta or as a starter.'
    },

    // ── SNACKS EXTRAS ──
    'veg puff': {
        name: 'Veg Puff', prepTime: '20 minutes', cookTime: '25 minutes', serves: '4 people (8 puffs)',
        ingredients: ['8 puff pastry sheets (ready-made)', 'potato', 'peas', 'onion', 'garam masala', 'cumin', 'green chilies', 'oil', 'salt'],
        cartIngredients: ['Potato', 'Onion', 'Cooking Oil'],
        preparation: ['Make dry potato-pea filling with spices, cool completely'],
        instructions: [
            'Thaw puff pastry if frozen.',
            'Spoon filling onto center of each sheet.',
            'Fold into a triangle or rectangle, seal edges with water.',
            'Press edges with a fork.',
            'Brush top with milk or egg wash.',
            'Bake at 200°C for 20–25 minutes until golden.'
        ],
        servingSuggestions: 'Serve with ketchup and tea.'
    },
    'egg puff': {
        name: 'Egg Puff', prepTime: '15 minutes', cookTime: '25 minutes', serves: '4 people',
        ingredients: ['8 puff pastry sheets', '4 eggs', 'onion', 'green chilies', 'pepper', 'oil', 'salt'],
        cartIngredients: ['Bread', 'Onion', 'Green Chili', 'Cooking Oil'],
        preparation: ['Boil and halve eggs', 'Sauté onion and chilies with pepper'],
        instructions: [
            'Place puff sheet on surface.',
            'Add a spoonful of onion mixture in center.',
            'Place half an egg yolk-side up.',
            'Fold pastry over and seal edges with fork.',
            'Brush with egg wash.',
            'Bake at 200°C for 20–25 minutes until golden and puffed.'
        ],
        servingSuggestions: 'Serve warm with ketchup.'
    },
    'chicken puff': {
        name: 'Chicken Puff', prepTime: '20 minutes', cookTime: '25 minutes', serves: '4 people',
        ingredients: ['8 puff pastry sheets', '200g chicken mince', 'onion', 'ginger garlic paste', 'garam masala', 'chili powder', 'oil', 'salt', 'coriander'],
        cartIngredients: ['Chicken', 'Onion', 'Cooking Oil'],
        preparation: ['Cook chicken mince with spices until dry, cool'],
        instructions: [
            'Spoon chicken filling onto puff pastry center.',
            'Fold over and crimp edges tightly with fork.',
            'Brush with milk or egg wash.',
            'Bake at 200°C for 20–25 minutes.',
            'Rest 5 minutes, serve warm.'
        ],
        servingSuggestions: 'Serve hot with chutney.'
    },
    'onion pakoda': {
        name: 'Onion Pakoda', prepTime: '10 minutes', cookTime: '15 minutes', serves: '3 people',
        ingredients: ['3 large onions (thinly sliced)', '1 cup besan', 'green chilies', 'ginger', 'carom seeds', 'curry leaves', 'chili powder', 'oil', 'salt'],
        cartIngredients: ['Onion', 'Cooking Oil', 'Green Chili'],
        preparation: ['Mix sliced onions with salt to release moisture'],
        instructions: [
            'Add besan, spices, and minimal water to onion — batter should be thick.',
            'Heat oil for deep frying.',
            'Drop clusters of batter into oil.',
            'Fry on medium heat until crispy and golden.',
            'Drain and serve piping hot.'
        ],
        servingSuggestions: 'Serve with chutney and hot chai.'
    },

    // ── DESSERTS EXTRAS ──
    'jalebi': {
        name: 'Jalebi', prepTime: '8 hours', cookTime: '20 minutes', serves: '4 people',
        ingredients: ['1 cup maida', '1 tbsp yogurt', 'a pinch of baking soda', 'saffron', '2 cups sugar', '1 cup water', 'cardamom', 'oil for frying'],
        cartIngredients: ['Maida', 'Yogurt', 'Cardamom', 'Cooking Oil'],
        preparation: ['Ferment maida-yogurt batter overnight', 'Make sugar syrup with saffron and cardamom'],
        instructions: [
            'Fill batter into a squeeze bottle or piping bag.',
            'Heat oil in a shallow pan.',
            'Pipe batter in circular swirling motions.',
            'Fry until light golden and crispy.',
            'Drop immediately into warm sugar syrup.',
            'Soak 30 seconds, remove, and serve.'
        ],
        servingSuggestions: 'Serve hot with rabdi or curd.'
    },
    'black forest cake': {
        name: 'Black Forest Cake', prepTime: '30 minutes', cookTime: '35 minutes', serves: '8 people',
        ingredients: ['2 cups maida', '1.5 cups sugar', '3/4 cup cocoa', '2 eggs', '1 cup buttermilk', 'baking powder', 'baking soda', 'whipped cream', 'cherries', 'chocolate shavings'],
        cartIngredients: ['Maida', 'Butter', 'Milk', 'Cheese'],
        preparation: ['Bake chocolate sponge, cool', 'Whip cream with sugar until stiff'],
        instructions: [
            'Slice cooled cake into 2 or 3 layers.',
            'Soak each layer with cherry syrup.',
            'Spread whipped cream on first layer.',
            'Add cherries over cream.',
            'Place second layer and repeat.',
            'Frost outer cake with whipped cream.',
            'Decorate with chocolate shavings and cherries on top.'
        ],
        servingSuggestions: 'Refrigerate 2 hours before slicing for clean cuts.'
    },
    'vanilla ice cream': {
        name: 'Vanilla Ice Cream', prepTime: '15 minutes + 6h freeze', cookTime: '10 minutes', serves: '4 people',
        ingredients: ['2 cups heavy cream', '1 cup milk', '3/4 cup sugar', '3 egg yolks', '2 tsp vanilla extract'],
        cartIngredients: ['Milk', 'Cream'],
        preparation: ['Whisk egg yolks and sugar until pale', 'Warm milk until steaming'],
        instructions: [
            'Slowly whisk hot milk into egg mixture to temper.',
            'Return to pot and stir on low heat until custard thickens.',
            'Strain, stir in cream and vanilla.',
            'Cool in fridge until cold.',
            'Churn or freeze, whisk every 2 hours to break crystals.',
            'Freeze firm and scoop.'
        ],
        servingSuggestions: 'Top with chocolate sauce or fresh fruit.'
    },
    'chocolate ice cream': {
        name: 'Chocolate Ice Cream', prepTime: '15 minutes + 6h freeze', cookTime: '10 minutes', serves: '4 people',
        ingredients: ['2 cups heavy cream', '1 cup milk', '3/4 cup sugar', '1/2 cup cocoa powder', '3 egg yolks', '1 tsp vanilla'],
        cartIngredients: ['Milk', 'Cream', 'Chocolate'],
        preparation: ['Whisk yolks and sugar', 'Warm milk with cocoa until dissolved'],
        instructions: [
            'Temper hot chocolate milk into egg mixture.',
            'Cook on low heat until custard coats spoon.',
            'Strain, stir in cream and vanilla.',
            'Chill completely in fridge.',
            'Freeze, whisking every 2 hours.',
            'Freeze firm and scoop.'
        ],
        servingSuggestions: 'Top with sprinkles or brownie crumbles.'
    },
    'strawberry ice cream': {
        name: 'Strawberry Ice Cream', prepTime: '15 minutes + 6h freeze', cookTime: '10 minutes', serves: '4 people',
        ingredients: ['2 cups heavy cream', '1 cup milk', '3/4 cup sugar', '1.5 cups fresh strawberries', '2 egg yolks', '1 tsp vanilla'],
        cartIngredients: ['Milk', 'Cream', 'Strawberry'],
        preparation: ['Blend strawberries with 1/4 cup sugar into puree'],
        instructions: [
            'Make vanilla custard base with milk, yolks, sugar, and cream.',
            'Cool completely.',
            'Fold in strawberry puree.',
            'Freeze, whisking every 2 hours to keep creamy.',
            'Freeze firm.',
            'Scoop and garnish with fresh strawberry.'
        ],
        servingSuggestions: 'Serve in a cone or bowl with wafers.'
    }
};

export default recipes;

