export interface Comment {
  id: number;
  productId: number;
  author: string;
  text: string;
  rating: number;
  date: string;
}

export const comments: Comment[] = [
  { id: 1, productId: 1, author: "Aysel M.", text: "Amazing performance! Battery life is great and the display is stunning.", rating: 5, date: "2026-12-20" },
  { id: 2, productId: 1, author: "Elvin K.", text: "Very good laptop, but a bit expensive.", rating: 4, date: "2026-12-18" },
  { id: 3, productId: 1, author: "Nigar R.", text: "Perfect for development. Next.js runs smoothly!", rating: 5, date: "2026-12-15" },
  { id: 4, productId: 2, author: "Murad H.", text: "The keyboard is the best I have ever used.", rating: 5, date: "2026-12-19" },
  { id: 5, productId: 2, author: "Leyla A.", text: "Good laptop, the speakers could be better.", rating: 3, date: "2026-12-11" },
  { id: 6, productId: 3, author: "Rauf Q.", text: "The camera is incredible, especially at night.", rating: 5, date: "2026-12-21" },
  { id: 7, productId: 3, author: "Sevinc T.", text: "Great phone, but it gets warm when gaming.", rating: 4, date: "2026-12-14" },
  { id: 8, productId: 4, author: "Kamran B.", text: "Beautiful screen and smooth performance.", rating: 4, date: "2026-12-17" },
  { id: 9, productId: 5, author: "Gunel S.", text: "Noise cancellation works really well on the metro.", rating: 5, date: "2026-12-16" },
  { id: 10, productId: 5, author: "Tural N.", text: "Sound is good, but the case scratches easily.", rating: 4, date: "2026-12-10" },
  { id: 11, productId: 6, author: "Fidan V.", text: "Loud and the battery lasts all day.", rating: 5, date: "2026-12-13" },
  { id: 12, productId: 7, author: "Orxan C.", text: "Useful for workouts, battery could last longer.", rating: 4, date: "2026-12-12" },
  { id: 13, productId: 8, author: "Aytac E.", text: "Most comfortable mouse I have used.", rating: 5, date: "2026-12-22" },
];

export function getCommentsByProductId(productId: number) {
  return comments.filter((comment) => comment.productId === productId);
}

export function getAverageRating(list: Comment[]) {
  if (list.length === 0) {
    return 0;
  }

  const total = list.reduce((sum, comment) => sum + comment.rating, 0);
  return total / list.length;
}
