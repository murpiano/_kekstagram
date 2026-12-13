// Local sample data keeps the training gallery usable when the API is offline.
export const demoPhotos = Array.from({ length: 25 }, (_, index) => ({
  id: index + 1,
  url: `photos/${index + 1}.jpg`,
  description: `Демонстрационная фотография ${index + 1}`,
  likes: (index + 1) * 7,
  comments: Array.from({ length: index % 12 }, (unused, commentIndex) => ({
    id: index * 12 + commentIndex,
    avatar: `img/avatar-${commentIndex % 6 + 1}.svg`,
    name: `Гость ${commentIndex + 1}`,
    message: `Демонстрационный комментарий ${commentIndex + 1}`,
  })),
}));
