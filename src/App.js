import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // High Quality Food Images (Pexels CDN with high resolution)
  const sliderImages = [
    {
      url: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Premium North Indian Thali',
      description: 'Authentic Indian cuisine with rich flavors and aromatic spices',
      category: 'North Indian'
    },
    {
      url: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Royal Paneer Butter Masala',
      description: 'Creamy cottage cheese curry with traditional Indian spices',
      category: 'North Indian'
    },
    {
      url: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Crispy Masala Dosa',
      description: 'South Indian specialty with potato filling and coconut chutney',
      category: 'South Indian'
    },
    {
      url: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Tandoori Paneer Tikka',
      description: 'Smoky grilled paneer with mint chutney',
      category: 'North Indian'
    },
    {
      url: 'https://images.pexels.com/photos/1435903/pexels-photo-1435903.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Fresh Italian Pasta',
      description: 'Creamy Alfredo pasta with exotic mushrooms',
      category: 'Italian'
    }
  ];

  // Auto slide effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const [foodItems, setFoodItems] = useState([
    // ============ STARTERS ============
    {
      id: 1,
      name: 'Paneer Tikka',
      price: 249,
      category: 'Starters',
      subcategory: 'Tandoori',
      image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Smoky grilled cottage cheese marinated in yogurt and spices',
      longDescription: 'Succulent paneer cubes marinated in hung curd, ginger-garlic paste, and traditional tandoori spices, grilled to perfection in clay oven. Served with mint chutney and onion rings.',
      rating: 4.9,
      type: 'veg',
      calories: '320 cal',
      prepTime: '25 mins',
      bestSeller: true,
      spicy: 'Medium',
      servings: '2 people'
    },
    {
      id: 2,
      name: 'Hara Bhara Kabab',
      price: 199,
      category: 'Starters',
      subcategory: 'Healthy',
      image: 'https://images.pexels.com/photos/1729932/pexels-photo-1729932.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spinach and green peas kabab with subtle spices',
      longDescription: 'Healthy and delicious kababs made with fresh spinach, green peas, and potatoes, flavored with ginger and green chilies. Shallow fried to golden perfection.',
      rating: 4.5,
      type: 'veg',
      calories: '180 cal',
      prepTime: '20 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 3,
      name: 'Crispy Corn',
      price: 169,
      category: 'Starters',
      subcategory: 'Fried',
      image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Sweet corn kernels crispy fried with spices',
      longDescription: 'American corn kernels coated in spiced batter and deep-fried until crispy. Tossed with chaat masala and served with schezwan sauce.',
      rating: 4.4,
      type: 'veg',
      calories: '280 cal',
      prepTime: '15 mins',
      bestSeller: false,
      spicy: 'Medium',
      servings: '2 people'
    },
    {
      id: 4,
      name: 'Veg Seekh Kabab',
      price: 219,
      category: 'Starters',
      subcategory: 'Tandoori',
      image: 'https://images.pexels.com/photos/1729932/pexels-photo-1729932.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spiced vegetable kababs on skewers',
      longDescription: 'Mixed vegetables and lentils blended with aromatic spices, shaped on skewers and grilled in tandoor. Served with green chutney and salad.',
      rating: 4.6,
      type: 'veg',
      calories: '250 cal',
      prepTime: '25 mins',
      bestSeller: true,
      spicy: 'Medium',
      servings: '2 people'
    },

    // ============ SOUTH INDIAN ============
    {
      id: 5,
      name: 'Masala Dosa',
      price: 169,
      category: 'South Indian',
      subcategory: 'Dosa',
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Crispy rice crepe with potato filling',
      longDescription: 'Paper-thin crispy dosa made from fermented rice and lentil batter, filled with spiced potato masala. Served with coconut chutney, sambar, and tomato chutney.',
      rating: 4.9,
      type: 'veg',
      calories: '350 cal',
      prepTime: '20 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '1 person'
    },
    {
      id: 6,
      name: 'Ghee Roast Dosa',
      price: 199,
      category: 'South Indian',
      subcategory: 'Dosa',
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Crispy dosa roasted in pure ghee',
      longDescription: 'Special dosa roasted with generous amount of pure ghee until crispy and golden. Served with potato masala and assorted chutneys.',
      rating: 4.8,
      type: 'veg',
      calories: '420 cal',
      prepTime: '20 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '1 person'
    },
    {
      id: 7,
      name: 'Idli Sambhar',
      price: 129,
      category: 'South Indian',
      subcategory: 'Breakfast',
      image: 'https://images.pexels.com/photos/9418647/pexels-photo-9418647.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Soft rice cakes with lentil soup',
      longDescription: 'Fluffy steamed idlis made from fermented rice and urad dal batter. Served with piping hot sambar, coconut chutney, and tomato chutney.',
      rating: 4.7,
      type: 'veg',
      calories: '180 cal',
      prepTime: '15 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 8,
      name: 'Medu Vada',
      price: 139,
      category: 'South Indian',
      subcategory: 'Breakfast',
      image: 'https://images.pexels.com/photos/9418647/pexels-photo-9418647.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Crispy lentil donuts with sambar',
      longDescription: 'Crispy and fluffy urad dal vadas with a soft interior, deep-fried to golden perfection. Served with sambar and coconut chutney.',
      rating: 4.6,
      type: 'veg',
      calories: '280 cal',
      prepTime: '15 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 9,
      name: 'Uttapam',
      price: 159,
      category: 'South Indian',
      subcategory: 'Pancake',
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Thick rice pancake with toppings',
      longDescription: 'Thick and soft rice pancake topped with onions, tomatoes, green chilies, and coriander. Cooked until golden and served with chutneys.',
      rating: 4.5,
      type: 'veg',
      calories: '300 cal',
      prepTime: '20 mins',
      bestSeller: false,
      spicy: 'Medium',
      servings: '2 people'
    },

    // ============ NORTH INDIAN ============
    {
      id: 10,
      name: 'Paneer Butter Masala',
      price: 329,
      category: 'North Indian',
      subcategory: 'Curry',
      image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Cottage cheese in rich creamy gravy',
      longDescription: 'Soft paneer cubes simmered in a rich, creamy tomato-based gravy with butter and cream. Flavored with kasuri methi and aromatic spices.',
      rating: 4.9,
      type: 'veg',
      calories: '450 cal',
      prepTime: '30 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 11,
      name: 'Dal Makhani',
      price: 229,
      category: 'North Indian',
      subcategory: 'Dal',
      image: 'https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Creamy black lentils cooked overnight',
      longDescription: 'Whole black lentils and kidney beans slow-cooked overnight with butter, cream, and aromatic spices. A Punjabi delicacy.',
      rating: 4.8,
      type: 'veg',
      calories: '320 cal',
      prepTime: '35 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 12,
      name: 'Veg Biryani',
      price: 279,
      category: 'North Indian',
      subcategory: 'Rice',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Aromatic rice with mixed vegetables',
      longDescription: 'Long-grain basmati rice layered with mixed vegetables, fried onions, and aromatic biryani spices, cooked in dum style. Served with raita and salan.',
      rating: 4.7,
      type: 'veg',
      calories: '400 cal',
      prepTime: '35 mins',
      bestSeller: true,
      spicy: 'Medium',
      servings: '2 people'
    },
    {
      id: 13,
      name: 'Chole Bhature',
      price: 199,
      category: 'North Indian',
      subcategory: 'Street Food',
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spicy chickpea curry with fried bread',
      longDescription: 'Punjabi-style spicy chickpea curry cooked with onions, tomatoes, and aromatic spices. Served with two fluffy fried bhaturas, onion salad, and pickle.',
      rating: 4.8,
      type: 'veg',
      calories: '550 cal',
      prepTime: '25 mins',
      bestSeller: true,
      spicy: 'Medium',
      servings: '2 people'
    },
    {
      id: 14,
      name: 'Palak Paneer',
      price: 279,
      category: 'North Indian',
      subcategory: 'Curry',
      image: 'https://images.pexels.com/photos/1893556/pexels-photo-1893556.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Cottage cheese in creamy spinach',
      longDescription: 'Fresh paneer cubes in a smooth and creamy spinach gravy, tempered with garlic and spices. A healthy and delicious option.',
      rating: 4.7,
      type: 'veg',
      calories: '380 cal',
      prepTime: '30 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 15,
      name: 'Aloo Paratha',
      price: 149,
      category: 'North Indian',
      subcategory: 'Breads',
      image: 'https://images.pexels.com/photos/5560763/pexels-photo-5560763.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Stuffed potato flatbread with butter',
      longDescription: 'Whole wheat flatbread stuffed with spiced potato filling, cooked on tawa with ghee until golden. Served with butter, curd, and pickle.',
      rating: 4.6,
      type: 'veg',
      calories: '350 cal',
      prepTime: '20 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people'
    },

    // ============ PIZZA ============
    {
      id: 16,
      name: 'Margherita Pizza',
      price: 299,
      category: 'Pizza',
      subcategory: 'Classic',
      image: 'https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Fresh tomatoes, mozzarella, basil',
      longDescription: 'Classic Italian pizza with our signature tomato sauce, fresh mozzarella cheese, ripe tomatoes, and fresh basil leaves. Drizzled with olive oil.',
      rating: 4.7,
      type: 'veg',
      calories: '650 cal',
      prepTime: '25 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '1-2 people',
      size: 'Medium'
    },
    {
      id: 17,
      name: 'Farmhouse Pizza',
      price: 399,
      category: 'Pizza',
      subcategory: 'Loaded',
      image: 'https://images.pexels.com/photos/825661/pexels-photo-825661.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Loaded with bell peppers, onions, mushrooms',
      longDescription: 'Loaded with fresh bell peppers, onions, mushrooms, olives, and sweet corn on a bed of tangy pizza sauce and mozzarella cheese.',
      rating: 4.8,
      type: 'veg',
      calories: '720 cal',
      prepTime: '30 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people',
      size: 'Large'
    },
    {
      id: 18,
      name: 'Paneer Tikka Pizza',
      price: 449,
      category: 'Pizza',
      subcategory: 'Signature',
      image: 'https://images.pexels.com/photos/1566837/pexels-photo-1566837.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Tandoori paneer with spicy sauce',
      longDescription: 'Fusion pizza with tandoori paneer tikka, bell peppers, onions, and spicy mint sauce. Topped with mozzarella cheese and oregano.',
      rating: 4.9,
      type: 'veg',
      calories: '750 cal',
      prepTime: '30 mins',
      bestSeller: true,
      spicy: 'Medium',
      servings: '2 people',
      size: 'Large'
    },
    {
      id: 19,
      name: 'Veg Exotica Pizza',
      price: 499,
      category: 'Pizza',
      subcategory: 'Premium',
      image: 'https://images.pexels.com/photos/1146760/pexels-photo-1146760.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Premium vegetables with cheese burst',
      longDescription: 'Premium pizza topped with exotic vegetables like zucchini, bell peppers, broccoli, and sun-dried tomatoes. Extra cheese burst crust.',
      rating: 4.8,
      type: 'veg',
      calories: '820 cal',
      prepTime: '35 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '2 people',
      size: 'Large'
    },

    // ============ CHINESE ============
    {
      id: 20,
      name: 'Veg Manchurian',
      price: 219,
      category: 'Chinese',
      subcategory: 'Starters',
      image: 'https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Vegetable balls in spicy gravy',
      longDescription: 'Crispy vegetable balls tossed in a spicy and tangy manchurian sauce with onions and bell peppers. Available in dry or gravy.',
      rating: 4.6,
      type: 'veg',
      calories: '380 cal',
      prepTime: '25 mins',
      bestSeller: true,
      spicy: 'Hot',
      servings: '2 people'
    },
    {
      id: 21,
      name: 'Hakka Noodles',
      price: 189,
      category: 'Chinese',
      subcategory: 'Noodles',
      image: 'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Stir-fried noodles with vegetables',
      longDescription: 'Wok-tossed noodles with shredded vegetables in a light soy sauce seasoning. A classic Indo-Chinese favorite.',
      rating: 4.5,
      type: 'veg',
      calories: '420 cal',
      prepTime: '20 mins',
      bestSeller: false,
      spicy: 'Medium',
      servings: '2 people'
    },
    {
      id: 22,
      name: 'Spring Rolls',
      price: 169,
      category: 'Chinese',
      subcategory: 'Starters',
      image: 'https://images.pexels.com/photos/1729932/pexels-photo-1729932.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Crispy vegetable rolls',
      longDescription: 'Crispy fried rolls filled with shredded vegetables and noodles. Served with sweet chili sauce.',
      rating: 4.5,
      type: 'veg',
      calories: '280 cal',
      prepTime: '20 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 23,
      name: 'Schezwan Fried Rice',
      price: 209,
      category: 'Chinese',
      subcategory: 'Rice',
      image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spicy fried rice with vegetables',
      longDescription: 'Wok-tossed rice with vegetables in spicy schezwan sauce. Loaded with bell peppers, carrots, and spring onions.',
      rating: 4.6,
      type: 'veg',
      calories: '400 cal',
      prepTime: '20 mins',
      bestSeller: true,
      spicy: 'Hot',
      servings: '2 people'
    },
    {
      id: 24,
      name: 'Chilli Paneer',
      price: 249,
      category: 'Chinese',
      subcategory: 'Starters',
      image: 'https://images.pexels.com/photos/1437267/pexels-photo-1437267.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Crispy paneer in spicy sauce',
      longDescription: 'Crispy fried paneer cubes tossed in spicy schezwan sauce with onions, bell peppers, and green chilies. Available in dry or gravy.',
      rating: 4.8,
      type: 'veg',
      calories: '420 cal',
      prepTime: '25 mins',
      bestSeller: true,
      spicy: 'Hot',
      servings: '2 people'
    },

    // ============ ITALIAN ============
    {
      id: 25,
      name: 'Pasta Alfredo',
      price: 279,
      category: 'Italian',
      subcategory: 'Pasta',
      image: 'https://images.pexels.com/photos/1435903/pexels-photo-1435903.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Creamy white sauce pasta',
      longDescription: 'Creamy Alfredo sauce with mushrooms, garlic, and herbs, tossed with perfectly cooked pasta. Topped with parmesan cheese.',
      rating: 4.7,
      type: 'veg',
      calories: '520 cal',
      prepTime: '25 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '1-2 people'
    },
    {
      id: 26,
      name: 'Lasagna',
      price: 379,
      category: 'Italian',
      subcategory: 'Baked',
      image: 'https://images.pexels.com/photos/6046494/pexels-photo-6046494.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Layered pasta with vegetables',
      longDescription: 'Layers of pasta sheets with mixed vegetables, creamy béchamel sauce, tangy marinara sauce, and mozzarella cheese, baked to perfection.',
      rating: 4.8,
      type: 'veg',
      calories: '650 cal',
      prepTime: '35 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '2 people'
    },
    {
      id: 27,
      name: 'Risotto',
      price: 329,
      category: 'Italian',
      subcategory: 'Rice',
      image: 'https://images.pexels.com/photos/691174/pexels-photo-691174.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Creamy arborio rice with mushrooms',
      longDescription: 'Creamy Italian risotto made with arborio rice, mushrooms, white wine, and parmesan cheese. Finished with butter and parsley.',
      rating: 4.6,
      type: 'veg',
      calories: '480 cal',
      prepTime: '30 mins',
      bestSeller: false,
      spicy: 'Mild',
      servings: '1-2 people'
    },
    {
      id: 28,
      name: 'Garlic Bread',
      price: 149,
      category: 'Italian',
      subcategory: 'Sides',
      image: 'https://images.pexels.com/photos/1362534/pexels-photo-1362534.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Crispy bread with garlic butter',
      longDescription: 'Fresh baguette slices topped with garlic butter and herbs, baked until crispy. Served with marinara sauce.',
      rating: 4.5,
      type: 'veg',
      calories: '280 cal',
      prepTime: '15 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '2 people'
    },

    // ============ DESSERTS ============
    {
      id: 29,
      name: 'Gulab Jamun',
      price: 129,
      category: 'Desserts',
      subcategory: 'Indian Sweet',
      image: 'https://images.pexels.com/photos/4669186/pexels-photo-4669186.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Soft milk solids dumplings in sugar syrup',
      longDescription: 'Soft and spongy dumplings made from khoya, deep-fried until golden, and soaked in rose-flavored sugar syrup. Served warm.',
      rating: 4.9,
      type: 'veg',
      calories: '350 cal',
      prepTime: '15 mins',
      bestSeller: true,
      spicy: 'Sweet',
      servings: '2 pieces'
    },
    {
      id: 30,
      name: 'Rasmalai',
      price: 159,
      category: 'Desserts',
      subcategory: 'Indian Sweet',
      image: 'https://images.pexels.com/photos/4669186/pexels-photo-4669186.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Soft paneer discs in creamy saffron milk',
      longDescription: 'Soft and flattened paneer dumplings soaked in thickened, sweetened milk flavored with cardamom and saffron. Garnished with pistachios.',
      rating: 4.9,
      type: 'veg',
      calories: '320 cal',
      prepTime: '20 mins',
      bestSeller: true,
      spicy: 'Sweet',
      servings: '2 pieces'
    },
    {
      id: 31,
      name: 'Brownie with Ice Cream',
      price: 199,
      category: 'Desserts',
      subcategory: 'Bakery',
      image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Warm chocolate brownie with vanilla ice cream',
      longDescription: 'Rich and fudgy chocolate brownie served warm with a scoop of vanilla ice cream, drizzled with chocolate sauce.',
      rating: 4.8,
      type: 'veg',
      calories: '480 cal',
      prepTime: '15 mins',
      bestSeller: true,
      spicy: 'Sweet',
      servings: '1 person'
    },
    {
      id: 32,
      name: 'Fruit Salad',
      price: 159,
      category: 'Desserts',
      subcategory: 'Healthy',
      image: 'https://images.pexels.com/photos/1132047/pexels-photo-1132047.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Fresh seasonal fruits with honey',
      longDescription: 'Fresh seasonal fruits like apples, bananas, oranges, and pomegranate, tossed in honey and lemon juice. Served chilled.',
      rating: 4.5,
      type: 'veg',
      calories: '150 cal',
      prepTime: '10 mins',
      bestSeller: false,
      spicy: 'Sweet',
      servings: '1 person'
    },
    {
      id: 33,
      name: 'Chocolate Mousse',
      price: 179,
      category: 'Desserts',
      subcategory: 'Continental',
      image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Rich and creamy chocolate mousse',
      longDescription: 'Light and airy chocolate mousse made with dark chocolate and cream. Topped with chocolate shavings and served chilled.',
      rating: 4.7,
      type: 'veg',
      calories: '320 cal',
      prepTime: '10 mins',
      bestSeller: false,
      spicy: 'Sweet',
      servings: '1 person'
    },

    // ============ BEVERAGES ============
    {
      id: 34,
      name: 'Mango Lassi',
      price: 119,
      category: 'Beverages',
      subcategory: 'Indian',
      image: 'https://images.pexels.com/photos/4959908/pexels-photo-4959908.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Sweet mango yogurt drink',
      longDescription: 'Refreshing yogurt-based drink blended with sweet mango pulp and a hint of cardamom. Served chilled.',
      rating: 4.8,
      type: 'veg',
      calories: '200 cal',
      prepTime: '10 mins',
      bestSeller: true,
      spicy: 'Sweet',
      servings: '1 glass'
    },
    {
      id: 35,
      name: 'Masala Chai',
      price: 49,
      category: 'Beverages',
      subcategory: 'Indian',
      image: 'https://images.pexels.com/photos/1417946/pexels-photo-1417946.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Spiced Indian tea',
      longDescription: 'Traditional Indian tea brewed with aromatic spices like cardamom, ginger, and cinnamon. Served hot.',
      rating: 4.9,
      type: 'veg',
      calories: '60 cal',
      prepTime: '5 mins',
      bestSeller: true,
      spicy: 'Mild',
      servings: '1 cup'
    },
    {
      id: 36,
      name: 'Cold Coffee',
      price: 129,
      category: 'Beverages',
      subcategory: 'Cold',
      image: 'https://images.pexels.com/photos/3020919/pexels-photo-3020919.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Blended coffee with ice cream',
      longDescription: 'Chilled coffee blended with milk, sugar, and vanilla ice cream. Topped with chocolate syrup.',
      rating: 4.7,
      type: 'veg',
      calories: '250 cal',
      prepTime: '10 mins',
      bestSeller: false,
      spicy: 'Sweet',
      servings: '1 glass'
    }
  ]);

  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [sortBy, setSortBy] = useState('default');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showItemModal, setShowItemModal] = useState(false);

  // Load data from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('foodOrders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  // Save orders to localStorage
  useEffect(() => {
    localStorage.setItem('foodOrders', JSON.stringify(orders));
  }, [orders]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === 'monika') {
      setIsAuthenticated(true);
    } else {
      alert('Incorrect password!');
    }
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
    
    // Show animation
    const btn = document.activeElement;
    btn.classList.add('added-to-cart');
    setTimeout(() => btn.classList.remove('added-to-cart'), 500);
  };

  const removeFromCart = (itemId) => {
    setCart(cart.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(itemId);
    } else {
      setCart(cart.map(item =>
        item.id === itemId
          ? { ...item, quantity: newQuantity }
          : item
      ));
    }
  };

  const placeOrder = () => {
    if (cart.length === 0) {
      alert('Your cart is empty!');
      return;
    }

    const orderItems = cart.map(item => 
      `${item.name} (${item.quantity}) - ₹${item.price * item.quantity}`
    ).join('%0A');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const deliveryFee = 40;
    const gst = Math.round(total * 0.05);
    const grandTotal = total + deliveryFee + gst;

    // Correct WhatsApp number - 9340480198 (without any prefix)
    const message = `*New Order from Foodie's Paradise*%0A%0A*Order Details:*%0A${orderItems}%0A%0A*Summary:*%0ASubtotal: ₹${total}%0ADelivery Fee: ₹${deliveryFee}%0AGST (5%): ₹${gst}%0A*Total: ₹${grandTotal}*%0A%0A*Delivery Address:*%0A[Customer to provide]%0A%0A*Payment Method:*%0ACash on Delivery%0A%0AThank you for ordering!;`

    // Open WhatsApp with order details - using correct number format
    window.open(`https://wa.me/919340480198?text=${message}`, '_blank');

    const newOrder = {
      id: Date.now(),
      items: cart,
      total: grandTotal,
      subtotal: total,
      deliveryFee: deliveryFee,
      gst: gst,
      date: new Date().toLocaleString(),
      status: 'Pending',
      orderType: 'Delivery'
    };

    setOrders([...orders, newOrder]);
    setCart([]);
  };

  const viewItemDetails = (item) => {
    setSelectedItem(item);
    setShowItemModal(true);
  };

  const categories = ['All', ...new Set(foodItems.map(item => item.category))];

  // Filter and sort items
  const filteredItems = foodItems
    .filter(item => {
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           item.subcategory.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = filterType === 'all' || item.type === filterType;
      const matchesPrice = item.price >= priceRange[0] && item.price <= priceRange[1];
      return matchesCategory && matchesSearch && matchesType && matchesPrice;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderImages.length) % sliderImages.length);
  };

  if (!isAuthenticated) {
    return (
      <div className="login-container">
        <div className="login-box animate_animated animate_fadeIn">
          <div className="login-logo">
            <span className="logo-icon">🍔</span>
          </div>
          <h2>Welcome to Foodie's Paradise</h2>
          <p>Login to continue your food journey</p>
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <input
                type="password"
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="login-btn">
              <span>Login</span>
              <span className="btn-icon">→</span>
            </button>
          </form>
          <p className="demo-hint">Demo Password: <strong>monika</strong></p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="header">
        <nav className="navbar">
          <div className="nav-brand" onClick={() => setCurrentPage('home')}>
            <span className="brand-icon">🍔</span>
            <h1>Foodie's Paradise</h1>
          </div>
          
          <div className="nav-menu">
            <button 
              className={`nav-link ${currentPage === 'home' ? 'active' : ''}`}
              onClick={() => setCurrentPage('home')}
            >
              <span className="nav-icon">🏠</span>
              <span>Home</span>
            </button>
            <button 
              className={`nav-link ${currentPage === 'menu' ? 'active' : ''}`}
              onClick={() => setCurrentPage('menu')}
            >
              <span className="nav-icon">📋</span>
              <span>Menu</span>
            </button>
            <button 
              className={`nav-link ${currentPage === 'offers' ? 'active' : ''}`}
              onClick={() => setCurrentPage('offers')}
            >
              <span className="nav-icon">🏷️</span>
              <span>Offers</span>
            </button>
            <button 
              className={`nav-link ${currentPage === 'orders' ? 'active' : ''}`}
              onClick={() => setCurrentPage('orders')}
            >
              <span className="nav-icon">📦</span>
              <span>Orders</span>
            </button>
            <button 
              className={`nav-link ${currentPage === 'about' ? 'active' : ''}`}
              onClick={() => setCurrentPage('about')}
            >
              <span className="nav-icon">ℹ️</span>
              <span>About</span>
            </button>
            <button 
              className={`nav-link ${currentPage === 'contact' ? 'active' : ''}`}
              onClick={() => setCurrentPage('contact')}
            >
              <span className="nav-icon">📞</span>
              <span>Contact</span>
            </button>
          </div>

          <div className="nav-actions">
            <button className="cart-button" onClick={() => setCurrentPage('cart')}>
              <span className="cart-icon">🛒</span>
              <span className="cart-text">Cart</span>
              {cart.length > 0 && (
                <span className="cart-badge">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
              )}
            </button>
          </div>
        </nav>
      </header>

      {/* Home Page */}
      {currentPage === 'home' && (
        <>
          {/* Hero Slider */}
          <section className="hero-slider">
            <div className="slider-container">
              <button className="slider-btn prev" onClick={prevSlide}>❮</button>
              <button className="slider-btn next" onClick={nextSlide}>❯</button>
              
              {sliderImages.map((slide, index) => (
                <div
                  key={index}
                  className={`slide ${index === currentSlide ? 'active' : ''}`}
                  style={{ backgroundImage: `url(${slide.url})` }}
                >
                  <div className="slide-overlay"></div>
                  <div className="slide-content animate_animated animate_fadeInUp">
                    <span className="slide-category">{slide.category}</span>
                    <h2>{slide.title}</h2>
                    <p>{slide.description}</p>
                    <button 
                      className="slide-btn"
                      onClick={() => {
                        setSelectedCategory(slide.category);
                        setCurrentPage('menu');
                      }}
                    >
                      Order Now
                      <span className="btn-arrow">→</span>
                    </button>
                  </div>
                </div>
              ))}

              <div className="slider-dots">
                {sliderImages.map((_, index) => (
                  <span
                    key={index}
                    className={`dot ${index === currentSlide ? 'active' : ''}`}
                    onClick={() => setCurrentSlide(index)}
                  ></span>
                ))}
              </div>
            </div>
          </section>

       {/* Features Section - Why Choose Us */}
<section className="features">
  <div className="container">
    <h2 className="section-title">Why Choose Us?</h2>
    <div className="features-grid">
      <div className="feature-card">
        <div className="feature-icon">🌿</div>
        <h3>100% Vegetarian</h3>
        <p>All our dishes are prepared in a pure vegetarian kitchen with separate cooking areas</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">⚡</div>
        <h3>Fast Delivery</h3>
        <p>Quick delivery within 30-40 minutes with real-time tracking</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">💰</div>
        <h3>Best Prices</h3>
        <p>Affordable prices with great quality and generous portions</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">🧑‍🍳</div>
        <h3>Expert Chefs</h3>
        <p>Prepared by experienced chefs using authentic recipes</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">🧹</div>
        <h3>Hygienic Kitchen</h3>
        <p>5-star hygiene standards and fresh ingredients daily</p>
      </div>
      
      <div className="feature-card">
        <div className="feature-icon">🎁</div>
        <h3>Special Offers</h3>
        <p>Regular discounts and combo offers for regular customers</p>
      </div>
    </div>
  </div>
</section>

          {/* Categories Preview */}
          <section className="categories-preview">
            <div className="container">
              <h2 className="section-title">Explore Categories</h2>
              <div className="category-grid">
                {['Starters', 'South Indian', 'North Indian', 'Pizza', 'Chinese', 'Italian', 'Desserts', 'Beverages'].map(cat => {
                  const catItems = foodItems.filter(item => item.category === cat);
                  const catImage = catItems[0]?.image || 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800';
                  return (
                    <div 
                      key={cat} 
                      className="category-card"
                      onClick={() => {
                        setSelectedCategory(cat);
                        setCurrentPage('menu');
                      }}
                    >
                      <div className="category-image">
                        <img src={catImage} alt={cat} />
                        <div className="category-overlay"></div>
                      </div>
                      <div className="category-info">
                        <h3>{cat}</h3>
                        <p>{catItems.length} Items</p>
                      </div>
                    </div>
                  );  })}
              </div>
            </div>
          </section>

       {/* Popular Items - Most Popular Dishes */}
<section className="popular-items">
  <div className="container">
    <h2 className="section-title">Most Popular Dishes</h2>
    <div className="popular-grid">
      {foodItems.filter(item => item.bestSeller).slice(0, 6).map(item => (
        <div key={item.id} className="popular-card">
          <div className="popular-image">
            <img src={item.image} alt={item.name} />
            <span className="popular-badge">Best Seller</span>
          </div>
          <div className="popular-info">
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <div className="popular-meta">
              <span className="rating">⭐ {item.rating}</span>
              <span className="prep-time">⏱️ {item.prepTime}</span>
            </div>
            <div className="popular-footer">
              <span className="price">₹{item.price}</span>
              <button 
                className="add-btn"
                onClick={() => addToCart(item)}
              >
                Add
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

          {/* Special Offers */}
          <section className="special-offers">
            <div className="container">
              <h2 className="section-title">Special Offers</h2>
              <div className="offers-grid">
                <div className="offer-card">
                  <div className="offer-content">
                    <h3>Weekend Special</h3>
                    <p>Get 20% off on all Pizzas</p>
                    <span className="offer-code">Use Code: PIZZA20</span>
                  </div>
                </div>
                <div className="offer-card">
                  <div className="offer-content">
                    <h3>Combo Offer</h3>
                    <p>Buy 2 Get 1 Free on Desserts</p>
                    <span className="offer-code">Use Code: DESSERT321</span>
                  </div>
                </div>
                <div className="offer-card">
                  <div className="offer-content">
                    <h3>First Order</h3>
                    <p>Free Delivery on first order</p>
                    <span className="offer-code">Use Code: FIRSTMEAL</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Menu Page */}
      {currentPage === 'menu' && (
        <main className="main-content">
          <div className="sidebar">
            <div className="search-box">
              <input
                type="text"
                placeholder="Search food, category..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
            
            <div className="filter-toggle" onClick={() => setShowFilters(!showFilters)}>
              <span>{showFilters ? '▼' : '▶'} Filters</span>
              <span className="filter-count">
                {filterType !== 'all' || priceRange[1] < 500 || sortBy !== 'default' ? '●' : ''}
              </span>
            </div>

            <div className={`filters-section ${showFilters ? 'show' : ''}`}>
              <div className="filter-group">
                <h3>Categories</h3>
                <div className="category-buttons">
                  {categories.map(category => (
                    <button
                      key={category}
                      className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="filter-group">
                <h3>Food Type</h3>
                <div className="radio-group">
                  <label className={`radio-label ${filterType === 'all' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="foodType"
                      value="all"
                      checked={filterType === 'all'}
                      onChange={(e) => setFilterType(e.target.value)}
                    />
                    <span>All</span>
                  </label>
                  <label className={`radio-label ${filterType === 'veg' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="foodType"
                      value="veg"
                      checked={filterType === 'veg'}
                      onChange={(e) => setFilterType(e.target.value)}
                    />
                    <span>🌿 Veg Only</span>
                  </label>
                </div>
              </div>

              <div className="filter-group">
                <h3>Price Range (₹{priceRange[1]})</h3>
                <input
                  type="range"
                  min="0"
                  max="500"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="price-slider"
                />
                <div className="price-display">
                  <span>₹0</span>
                  <span>₹{priceRange[1]}+</span>
                </div>
              </div>

              <div className="filter-group">
                <h3>Sort By</h3>
                <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="sort-select">
                  <option value="default">Recommended</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                  <option value="name">Name A-Z</option>
                </select>
              </div>

              <button 
                className="clear-filters"
                onClick={() => {
                  setSelectedCategory('All');
                  setFilterType('all');
                  setPriceRange([0, 500]);
                  setSortBy('default');
                  setSearchTerm('');
                }}
              >
                Clear All Filters
              </button>
            </div>

            <div className="cart-section">
              <h3>
                <span className="cart-title">Your Cart</span>
                <span className="cart-count-badge">{cart.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </h3>
              
              {cart.length === 0 ? (
                <div className="empty-cart">
                  <span className="empty-cart-icon">🛒</span>
                  <p>Your cart is empty</p>
                  <small>Add items from the menu</small>
                </div>
              ) : (
                <>
                  <div className="cart-items">
                    {cart.map(item => (
                      <div key={item.id} className="cart-item animate-slide">
                        <img src={item.image} alt={item.name} />
                        <div className="cart-item-details">
                          <h4>{item.name}</h4>
                          <p className="cart-item-price">₹{item.price} x {item.quantity}</p>
                          <div className="cart-item-actions">
                            <button 
                              className="qty-btn"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              -
                            </button>
                            <span className="qty">{item.quantity}</span>
                            <button 
                              className="qty-btn"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="cart-total">
                    <span>Subtotal:</span>
                    <span>₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
                  </div>
                  
                  <button className="place-order-btn" onClick={placeOrder}>
                    <span>Place Order</span>
                    <span className="btn-icon">→</span>
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="food-grid">
            {filteredItems.length > 0 ? (
              filteredItems.map(item => (
                <div key={item.id} className="food-card animate-on-scroll">
                  <div className="food-image-container">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      onClick={() => viewItemDetails(item)}
                    />
                    {item.bestSeller && (
                      <span className="best-seller-badge">🔥 Best Seller</span>
                    )}
                    <span className="food-type-badge">{item.type === 'veg' ? '🌿 Veg' : '🍗 Non-Veg'}</span>
                    <span className="prep-time-badge">⏱️ {item.prepTime}</span>
                  </div>
                  
                  <div className="food-details">
                    <div className="food-header">
                      <h3>{item.name}</h3>
                      <span className="food-category">{item.subcategory}</span>
                    </div>
                    
                    <p className="description">{item.description}</p>
                    
                    <div className="food-meta">
                      <span className="rating">
                        ⭐ {item.rating}
                        <span className="rating-count">(120+)</span>
                      </span>
                      <span className="calories">🔥 {item.calories}</span>
                    </div>
                    
                    <div className="food-footer">
                      <span className="price">₹{item.price}</span>
                      <button 
                        className="add-to-cart-btn"
                        onClick={() => addToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="no-results">
                <span className="no-results-icon">😕</span>
                <h3>No items found</h3>
                <p>Try adjusting your filters</p>
                <button 
                  className="reset-btn"
                  onClick={() => {
                    setSelectedCategory('All');
                    setFilterType('all');
                    setPriceRange([0, 500]);
                    setSearchTerm('');
                  }}
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </main>
      )}

      {/* Cart Page */}
      {currentPage === 'cart' && (
        <section className="cart-page">
          <div className="container">
            <h2 className="page-title">Your Shopping Cart</h2>
            
            {cart.length === 0 ? (
              <div className="empty-cart-page">
                <div className="empty-cart-animation">
                  <span className="empty-cart-icon-large">🛒</span>
                </div>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added anything yet</p>
                <button 
                  className="browse-menu-btn"
                  onClick={() => setCurrentPage('menu')}
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <div className="cart-container">
                <div className="cart-items-list">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item-full animate-slide">
                      <div className="item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      
                      <div className="item-details">
                        <h3>{item.name}</h3>
                        <p className="item-description">{item.description}</p>
                        <div className="item-meta">
                          <span className="item-category">{item.category}</span>
                          <span className="item-spicy">{item.spicy}</span>
                        </div>
                      </div>
                      
                      <div className="item-price-info">
                        <div className="item-price">₹{item.price}</div>
                        <div className="item-quantity">
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="qty">{item.quantity}</span>
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>
                        <div className="item-subtotal">
                          ₹{item.price * item.quantity}
                        </div>
                      </div>
                      
                      <button 
                        className="remove-item"
                        onClick={() => removeFromCart(item.id)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="cart-summary">
                  <h3>Order Summary</h3>
                  
                  <div className="summary-items">
                    <div className="summary-row">
                      <span>Subtotal ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
                      <span>₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)}</span>
                    </div>
                    <div className="summary-row">
                      <span>Delivery Fee</span>
                      <span>₹40</span>
                    </div>
                    <div className="summary-row">
                      <span>GST (5%)</span>
                      <span>₹{Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.05)}</span>
                    </div>
                  </div>
                  
                  <div className="summary-total">
                    <span>Total</span>
                    <span>₹{cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) + 40 + Math.round(cart.reduce((sum, item) => sum + (item.price * item.quantity), 0) * 0.05)}</span>
                  </div>
                  
                  <div className="delivery-info">
                    <span>🚚</span>
                    <span>Estimated delivery in 30-40 mins</span>
                  </div>
                  
                  <button className="checkout-btn" onClick={placeOrder}>
                    <span>Proceed to Checkout</span>
                    <span className="btn-icon">→</span>
                  </button>
                  
                  <button 
                    className="continue-shopping"
                    onClick={() => setCurrentPage('menu')}
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Orders Page */}
      {currentPage === 'orders' && (
        <section className="orders-page">
          <div className="container">
            <h2 className="page-title">My Orders</h2>
            
            {orders.length === 0 ? (
              <div className="no-orders">
                <span className="no-orders-icon">📦</span>
                <h3>No orders yet</h3>
                <p>Start ordering delicious food!</p>
                <button 
                  className="order-now-btn"
                  onClick={() => setCurrentPage('menu')}
                >
                  Order Now
                </button>
              </div>
            ) : (
              <div className="orders-list">
                {orders.map(order => (
                  <div key={order.id} className="order-card animate-slide">
                    <div className="order-header">
                      <div className="order-info">
                        <span className="order-id">Order #{order.id.toString().slice(-8)}</span>
                        <span className="order-date">{order.date}</span>
                      </div>
                      <span className={`order-status ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </div>
                    
                    <div className="order-items">
                      {order.items.map((item, index) => (
                        <div key={index} className="order-item">
                          <span className="item-name">{item.name}</span>
                          <span className="item-quantity">x{item.quantity}</span>
                          <span className="item-price">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="order-footer">
                      <div className="order-total">
                        <span>Total Amount:</span>
                        <span className="total-amount">₹{order.total}</span>
                      </div>
                      <button 
                        className="track-btn"
                        onClick={() => window.open('https://wa.me/919340480198', '_blank')}
                      >
                        Track Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Offers Page */}
      {currentPage === 'offers' && (
        <section className="offers-page">
          <div className="container">
            <h2 className="page-title">Special Offers</h2>
            <div className="offers-grid">
              <div className="offer-card-large animate-on-scroll">
                <div className="offer-badge">20% OFF</div>
                <h3>Weekend Special</h3>
                <p>Get 20% off on all Pizzas every weekend</p>
                <div className="offer-code">Use Code: PIZZA20</div>
                <button className="offer-btn">Apply Offer</button>
              </div>
              
              <div className="offer-card-large animate-on-scroll">
                <div className="offer-badge">BUY 2 GET 1</div>
                <h3>Dessert Lovers</h3>
                <p>Buy any 2 desserts and get 1 free</p>
                <div className="offer-code">Use Code: DESSERT321</div>
                <button className="offer-btn">Apply Offer</button>
              </div>
              
              <div className="offer-card-large animate-on-scroll">
                <div className="offer-badge">FREE DELIVERY</div>
                <h3>First Order</h3>
                <p>Free delivery on your first order</p>
                <div className="offer-code">Use Code: FIRSTMEAL</div>
                <button className="offer-btn">Apply Offer</button>
              </div>
              
              <div className="offer-card-large animate-on-scroll">
                <div className="offer-badge">₹100 OFF</div>
                <h3>Combo Offer</h3>
                <p>₹100 off on orders above ₹500</p>
                <div className="offer-code">Use Code: COMBO100</div>
                <button className="offer-btn">Apply Offer</button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* About Page */}
      {currentPage === 'about' && (
        <section className="about-page">
          <div className="container">
            <div className="about-hero">
              <h1>About Foodie's Paradise</h1>
              <p>Serving happiness through delicious vegetarian food since 2020</p>
            </div>
            
            <div className="about-content">
              <div className="about-image">
                <img src="https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&w=800" alt="Restaurant" />
              </div>
              
              <div className="about-text">
                <h2>Our Story</h2>
                <p>Founded in 2020, Foodie's Paradise started with a simple mission - to bring authentic, hygienic, and delicious vegetarian food to everyone. What began as a small kitchen has now grown into a beloved food delivery service serving thousands of happy customers.</p>
                
                <h2>Our Philosophy</h2>
                <p>We believe that great food starts with great ingredients. That's why we source only the freshest vegetables, purest spices, and highest quality dairy products. Our kitchen maintains 5-star hygiene standards, and every dish is prepared with love and care.</p>
                
                <div className="stats">
                  <div className="stat-item">
                    <span className="stat-number">5000+</span>
                    <span className="stat-label">Happy Customers</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">50+</span>
                    <span className="stat-label">Dishes</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-number">4.8</span>
                    <span className="stat-label">Rating</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Contact Page */}
      {currentPage === 'contact' && (
        <section className="contact-page">
          <div className="container">
            <h2 className="page-title">Get in Touch</h2>
            
            <div className="contact-container">
              <div className="contact-info">
                <div className="info-card">
                  <span className="info-icon">📍</span>
                  <h3>Visit Us</h3>
                  <p>123 Food Street, Veg Colony<br/>Mumbai - 400001</p>
                </div>
                
                <div className="info-card">
                  <span className="info-icon">📞</span>
                  <h3>Call Us</h3>
                  <p>+91 98765 43210<br/>+91 93404 80198</p>
                </div>
                
                <div className="info-card">
                  <span className="info-icon">✉️</span>
                  <h3>Email Us</h3>
                  <p>info@foodiesparadise.com<br/>support@foodiesparadise.com</p>
                </div>
                
                <div className="info-card">
                  <span className="info-icon">⏰</span>
                  <h3>Working Hours</h3>
                  <p>Monday - Sunday<br/>10:00 AM - 11:00 PM</p>
                </div>
              </div>
              
              <div className="contact-form">
                <h3>Send us a Message</h3>
                <form>
                  <div className="form-group">
                    <input type="text" placeholder="Your Name" />
                  </div>
                  <div className="form-group">
                    <input type="email" placeholder="Your Email" />
                  </div>
                  <div className="form-group">
                    <input type="text" placeholder="Subject" />
                  </div>
                  <div className="form-group">
                    <textarea placeholder="Your Message" rows="5"></textarea>
                  </div>
                  <button type="submit" className="submit-btn">
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Item Details Modal */}
      {showItemModal && selectedItem && (
        <div className="modal-overlay" onClick={() => setShowItemModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setShowItemModal(false)}>✕</button>
            
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedItem.image} alt={selectedItem.name} />
                {selectedItem.bestSeller && (
                  <span className="modal-badge">Best Seller</span>
                )}
              </div>
              
              <div className="modal-info">
                <h2>{selectedItem.name}</h2>
                <p className="modal-category">{selectedItem.category} • {selectedItem.subcategory}</p>
                
                <div className="modal-rating">
                  <span className="rating-star">⭐</span>
                  <span className="rating-value">{selectedItem.rating}</span>
                  <span className="rating-count">(120+ ratings)</span>
                </div>
                
                <p className="modal-description">{selectedItem.longDescription}</p>
                
                <div className="modal-details">
                  <div className="detail-item">
                    <span className="detail-label">⏱️ Prep Time</span>
                    <span className="detail-value">{selectedItem.prepTime}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">🔥 Calories</span>
                    <span className="detail-value">{selectedItem.calories}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">🌶️ Spiciness</span>
                    <span className="detail-value">{selectedItem.spicy}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">👥 Serves</span>
                    <span className="detail-value">{selectedItem.servings}</span>
                  </div>
                </div>
                
                <div className="modal-price">
                  <span className="price-label">Price</span>
                  <span className="price-value">₹{selectedItem.price}</span>
                </div>
                
                <button 
                  className="modal-add-btn"
                  onClick={() => {
                    addToCart(selectedItem);
                    setShowItemModal(false);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>Foodie's Paradise</h3>
              <p>Delivering happiness through delicious vegetarian food since 2020. Fresh, hygienic, and made with love.</p>
              <div className="social-links">
                <a href="#" className="social-link">📘</a>
                <a href="#" className="social-link">📷</a>
                <a href="#" className="social-link">🐦</a>
                <a href="#" className="social-link">📱</a>
              </div>
            </div>
            
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li onClick={() => setCurrentPage('home')}>Home</li>
                <li onClick={() => setCurrentPage('menu')}>Menu</li>
                <li onClick={() => setCurrentPage('offers')}>Offers</li>
                <li onClick={() => setCurrentPage('about')}>About Us</li>
                <li onClick={() => setCurrentPage('contact')}>Contact</li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Categories</h4>
              <ul>
                <li>Starters</li>
                <li>South Indian</li>
                <li>North Indian</li>
                <li>Pizza</li>
                <li>Chinese</li>
                <li>Italian</li>
                <li>Desserts</li>
                <li>Beverages</li>
              </ul>
            </div>
            
            <div className="footer-section">
              <h4>Download App</h4>
              <p>Order on the go with our app</p>
              <div className="app-buttons">
                <button className="app-btn">Google Play</button>
                <button className="app-btn">App Store</button>
              </div>
              <p className="payment-methods">Payment: 💳 📱 💵</p>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>&copy; 2024 Foodie's Paradise. All rights reserved.</p>
            <p>WhatsApp Order: +91 93404 80198</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;  