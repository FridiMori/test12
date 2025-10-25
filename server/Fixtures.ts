import mongoose from 'mongoose';
import config from './config';
import User from './models/User';
import Recipe from './models/Recipe';
import Comment from './models/Comment';

const run = async () => {
    await mongoose.connect(config.db);
    const db = mongoose.connection;

    try {
        await db.dropCollection('users');
        await db.dropCollection('recipes');
        await db.dropCollection('comments');
    } catch (e) {
        console.log('Collections were not present, skipping drop...');
    }

    const [user1, user2] = await User.create(
        {
            username: 'chef_mursha',
            email: 'mursha@gmail.com',
            password: '12345',
            displayName: 'Mursha',
            token: crypto.randomUUID(),
        },
        {
            username: 'Sanya',
            email: 'alexandr@gmail.com',
            password: '54321',
            displayName: 'Alexandr',
            token: crypto.randomUUID(),
        }
    );

    console.log('Users created!');

    const [goulash, tacos] = await Recipe.create(
        {
            author: user1._id,
            title: 'Гуляш',
            recipe: 'Нарежьте говядину кубиками. Обжарьте лук до золотистого цвета. Добавьте мясо и обжаривайте до румяной корочки. Добавьте паприку, томатную пасту и тушите 1.5-2 часа до мягкости. Подавайте с картофелем или макаронами.',
            image: 'goulash.jpeg',
        },
        {
            author: user2._id,
            title: 'Тако',
            recipe: 'Обжарьте говяжий фарш с луком и чесноком. Добавьте специи для тако и томатную пасту. Разогрейте тортильи. Выложите начинку, добавьте салат, помидоры, сыр и сметану. Подавайте с соусом сальса.',
            image: 'tacos.jpg',
        }
    );

    console.log('Recipes created!');


    await Comment.create(
        {
            user: user2._id,
            recipe: goulash._id,
            text: 'Отличный рецепт! Гуляш получился очень вкусным и ароматным.',
        },
        {
            user: user1._id,
            recipe: goulash._id,
            text: 'Готовила по этому рецепту, семья была в восторге!',
        },
        {
            user: user1._id,
            recipe: tacos._id,
            text: 'Быстро и вкусно! Идеальный ужин для всей семьи.',
        },
        {
            user: user2._id,
            recipe: tacos._id,
            text: 'Спасибо за рецепт!',
        }
    );

    console.log('Comments created!');

    console.log('User 1: maria@gmail.com / 12345');
    console.log('User 2: alex@gmail.com / 54321');
    await db.close();
};

run().catch(console.error);