// Music playlist
const playlist = {
  song: "Song 1 - Happy",
  next: {
    song: "Song 2 - Sad",
    next: {
      song: "Song 3 - Excited",
      next: null
    }
  }
};

// Play songs in order
console.log("Playing Playlist:");
let current = playlist;
while (current) {
  console.log("Now playing: " + current.song);
  current = current.next;
}
