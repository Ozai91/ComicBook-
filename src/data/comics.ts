import { Comic } from '../contexts/CartContext';

export const comics: Comic[] = [
  {
    id: 1,
    title: "The Amazing Spider-Man",
    publisher: "Marvel Comics",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1680016790208-756cd493c1a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ2ZWwlMjBjb21pYyUyMGJvb2t8ZW58MXx8fHwxNzU5NDU4NzA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Stan Lee",
    issue: "#1",
    description: "Join Peter Parker as he swings through New York City, balancing his life as a student and a superhero. This issue features the iconic origin story and first appearance of Spider-Man."
  },
  {
    id: 2,
    title: "Batman: The Dark Knight",
    publisher: "DC Comics",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1694747993968-c5beea3b5c88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRtYW4lMjBjb21pYyUyMGJvb2t8ZW58MXx8fHwxNzU5NDU2NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Frank Miller",
    issue: "#1",
    description: "Batman faces his greatest challenge yet in this dark and gritty tale that redefined the Dark Knight for a new generation. Gotham City has never been more dangerous."
  },
  {
    id: 3,
    title: "X-Men: Days of Future Past",
    publisher: "Marvel Comics",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1628426912481-b66c067fdf7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBzdXBlcmhlcm8lMjBjb3ZlcnxlbnwxfHx8fDE3NTk0NTg3MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Chris Claremont",
    issue: "#141",
    description: "In a dystopian future, the X-Men must send Kitty Pryde's consciousness back in time to prevent a catastrophic event that leads to the persecution of mutants."
  },
  {
    id: 4,
    title: "Wonder Woman",
    publisher: "DC Comics",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1628426912481-b66c067fdf7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBzdXBlcmhlcm8lMjBjb3ZlcnxlbnwxfHx8fDE3NTk0NTg3MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "George Perez",
    issue: "#1",
    description: "Diana Prince leaves Themyscira to bring peace to Man's World. This origin story showcases the Amazon warrior's first adventures in our world."
  },
  {
    id: 5,
    title: "The Flash: Rebirth",
    publisher: "DC Comics",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1694747993968-c5beea3b5c88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRtYW4lMjBjb21pYyUyMGJvb2t8ZW58MXx8fHwxNzU5NDU2NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Geoff Johns",
    issue: "#1",
    description: "Barry Allen returns as The Flash in this high-speed adventure that explores the Speed Force and introduces new threats to Central City."
  },
  {
    id: 6,
    title: "Iron Man: Extremis",
    publisher: "Marvel Comics",
    price: 6.99,
    image: "https://images.unsplash.com/photo-1680016790208-756cd493c1a1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJ2ZWwlMjBjb21pYyUyMGJvb2t8ZW58MXx8fHwxNzU5NDU4NzA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Warren Ellis",
    issue: "#1",
    description: "Tony Stark faces a new technological threat that forces him to upgrade his armor and reconsider what it means to be Iron Man in the modern world."
  },
  {
    id: 7,
    title: "Captain America: Winter Soldier",
    publisher: "Marvel Comics",
    price: 5.99,
    image: "https://images.unsplash.com/photo-1628426912481-b66c067fdf7a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21pYyUyMGJvb2slMjBzdXBlcmhlcm8lMjBjb3ZlcnxlbnwxfHx8fDE3NTk0NTg3MDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Ed Brubaker",
    issue: "#1",
    description: "Steve Rogers discovers that his old friend Bucky Barnes is alive and has been turned into a deadly assassin known as the Winter Soldier."
  },
  {
    id: 8,
    title: "Green Lantern: Secret Origin",
    publisher: "DC Comics",
    price: 4.99,
    image: "https://images.unsplash.com/photo-1694747993968-c5beea3b5c88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRtYW4lMjBjb21pYyUyMGJvb2t8ZW58MXx8fHwxNzU5NDU2NDc1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    author: "Geoff Johns",
    issue: "#1",
    description: "Hal Jordan's origin story is retold as he becomes the newest member of the Green Lantern Corps and protects Space Sector 2814."
  }
];