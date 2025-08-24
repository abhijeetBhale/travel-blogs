// src/data/mockPosts.ts
export interface Post {
    id: number;
    title: string;
    slug: string;
    content: string;
    coverImage: string;
    location: string;
    dateVisited: string;
  }
  
  export const mockPosts: Post[] = [
    {
      id: 1,
      title: "My Trek to the Valley of Flowers",
      slug: "trek-to-valley-of-flowers",
      content: "The journey to the Valley of Flowers is as beautiful as the destination itself. Nestled high in the Himalayas of Uttarakhand, this national park comes alive for a few months every year. \n\nThe trek begins from Govindghat and follows a path alongside the roaring Pushpawati River. The air gets cooler and crisper with every step, and the scenery shifts from dense forests to alpine meadows. It's a challenging but rewarding experience, perfect for anyone with a love for nature and adventure.",
      coverImage: "https://images.unsplash.com/photo-1594781494832-6a56b437e0c1?q=80&w=870",
      location: "Uttarakhand, India",
      dateVisited: "July 15, 2024",
    },
    {
      id: 2,
      title: "Exploring the Backwaters of Kerala",
      slug: "exploring-kerala-backwaters",
      content: "Floating on a traditional Kettuvallam (houseboat) through the serene backwaters of Alleppey is an experience of pure tranquility. The network of canals, lakes, and lagoons creates a world of its own, where life moves at a slower pace.\n\nYou'll glide past lush green paddy fields, coconut groves, and quaint villages. The local cuisine, prepared fresh on the boat, is a highlight, featuring delicious seafood and spices that Kerala is famous for. It's a perfect escape from the hustle and bustle of city life.",
      coverImage: "https://images.unsplash.com/photo-1602216056096-3b4046246aa7?q=80&w=870",
      location: "Kerala, India",
      dateVisited: "January 20, 2024",
    },
    {
      id: 3,
      title: "A Spiritual Journey in Varanasi",
      slug: "spiritual-journey-varanasi",
      content: "Varanasi, one of the oldest living cities in the world, is a powerful and intense place. The city is a labyrinth of narrow alleyways, ancient temples, and bustling ghats along the sacred Ganges River.\n\nThe daily evening Ganga Aarti ceremony at Dashashwamedh Ghat is a mesmerizing spectacle of fire, incense, and chants. A boat ride at dawn offers a peaceful view of the city's spiritual life unfolding. Varanasi is not just a destination; it's an experience that stays with you long after you leave.",
      coverImage: "https://images.unsplash.com/photo-1527429823539-75a04554b5a3?q=80&w=870",
      location: "Varanasi, India",
      dateVisited: "March 10, 2025",
    }
  ];