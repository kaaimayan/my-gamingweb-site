import Body from './Body';
import RDR from '../assets/Rdr2.webp'
import GTA5 from '../assets/gta5one.webp'
import CYBERPUNK from '../assets/cpy.webp'
import ELDENRING from '../assets/eld.webp'
import GODOFWAR from '../assets/god.jpg'
import HOGWARTS from '../assets/hogwar.webp'
import WITCHER3 from '../assets/W3.webp'
import SPIDERMAN from '../assets/sp3.webp'
import COD from '../assets/call3.webp'
import FORZA from '../assets/fo6.webp'

function GameList(){
    const GamesData = [
        {
            name: 'Red Dead Redemption 2',
            price: '$39.99',
            aboutGame: 'About the game: Red Dead Redemption 2 an open-world game developed by Rockstar Games.',
            image: RDR,
            href: 'https://store.steampowered.com/app/1174180/Red_Dead_Redemption_2/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Grand Theft Auto V',
            price: '$29.99',
            aboutGame: 'About the game: GTA V is an open-world action game developed by Rockstar Games ',
            image: GTA5,
            href: 'https://store.steampowered.com/app/271590/Grand_Theft_Auto_V/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Cyberpunk 2077',
            price: '$49.99',
            aboutGame: 'About the game: Cyberpunk 2077 is an open-world RPG set in a dystopian future city.',
            image: CYBERPUNK,
            href: 'https://store.steampowered.com/app/1091500/Cyberpunk_2077/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Elden Ring',
            price: '$59.99',
            aboutGame: 'About the game: Elden Ring is an action RPG developed by FromSoftware featuring a massive open world.',
            image: ELDENRING,
            href: 'https://store.steampowered.com/app/1245620/ELDEN_RING/',
            buyNow: 'Buy Now'
        },
        {
            name: 'God of War',
            price: '$49.99',
            aboutGame: 'About the game: God of War follows Kratos and his son Atreus on an epic mythological journey.',
            image: GODOFWAR,
            href: 'https://store.steampowered.com/app/1593500/God_of_War/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Hogwarts Legacy',
            price: '$59.99',
            aboutGame: 'About the game: Hogwarts Legacy is an open-world RPG set in the wizarding world of Harry Potter.',
            image: HOGWARTS,
            href: 'https://store.steampowered.com/app/990080/Hogwarts_Legacy/',
            buyNow: 'Buy Now'
        },
        {
            name: 'The Witcher 3',
            price: '$39.99',
            aboutGame: 'About the game: The Witcher 3 is an award-winning open-world RPG with rich storytelling and combat.',
            image: WITCHER3,
            href: 'https://store.steampowered.com/app/292030/The_Witcher_3_Wild_Hunt/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Spider-Man',
            price: '$59.99',
            aboutGame: 'About the game: Marvel Spider-Man features an original story with web-slinging action across New York City.',
            image: SPIDERMAN,
            href: 'https://store.steampowered.com/app/1817070/Marvels_Spider-Man_Remastered/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Call of Duty Modern Warfare III',
            price: '$69.99',
            aboutGame: 'About the game: Call of Duty Modern Warfare III features intense military combat.',
            image: COD,
            href: 'https://store.steampowered.com/app/2519060/Call_of_Duty_Modern_Warfare_III/',
            buyNow: 'Buy Now'
        },
        {
            name: 'Forza Horizon 5',
            price: '$59.99',
            aboutGame: 'About the game: Forza Horizon 5 is an open-world racing game featuring hundreds of cars, realistic graphics, and beautiful environments.',
            image: FORZA,
            href: 'https://store.steampowered.com/app/1551360/Forza_Horizon_5/',
            buyNow: 'Buy Now'
        },
    ];

    const cards = GamesData.map((game) => (
        <Body
            key={game.name}
            name={game.name}
            price={game.price}
            aboutGame={game.aboutGame}
            image={game.image}
            href={game.href}
        />
    ));

    return (
        <div className="card-list">
            {cards}
        </div>
    );
}

export default GameList;