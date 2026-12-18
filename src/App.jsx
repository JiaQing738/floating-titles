import "@magic-spells/scrolling-content";
import "./App.css";

const snowflakes = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: `${Math.random() * 1.2 + 0.6}rem`,
  duration: `${Math.random() * 6 + 6}s`,
  delay: `${Math.random() * 8}s`,
  opacity: Math.random() * 0.6 + 0.3,
  char: ["❄", "❅", "❆", "✦"][Math.floor(Math.random() * 4)],
}));

function App() {
  return (
    <div className="app">
      <div className="snowfall">
        {snowflakes.map((s) => (
          <span
            key={s.id}
            className="snowflake"
            style={{
              left: s.left,
              fontSize: s.size,
              animationDuration: s.duration,
              animationDelay: s.delay,
              opacity: s.opacity,
            }}
          >
            {s.char}
          </span>
        ))}
      </div>

      <div className="song-marquee">
        <scrolling-content speed="60" fade>
          <scrolling-track>
            <span>Jingle Bells</span>
            <span>Silent Night</span>
            <span>We Wish You a Merry Christmas</span>
            <span>White Christmas</span>
            <span>Last Christmas</span>
            <span>All I Want for Christmas Is You</span>
          </scrolling-track>
        </scrolling-content>

        <scrolling-content speed="45" fade direction="right">
          <scrolling-track>
            <span>Feliz Navidad</span>
            <span>Let It Snow!</span>
            <span>Silent Night</span>
            <span>Rudolph the Red-Nosed Reindeer</span>
            <span>Frosty the Snowman</span>
            <span>O Holy Night</span>
          </scrolling-track>
        </scrolling-content>

        <scrolling-content speed="55" fade>
          <scrolling-track>
            <span>Winter Wonderland</span>
            <span>Deck the Halls</span>
            <span>Joy to the World</span>
            <span>Jingle Bell Rock</span>
            <span>Have Yourself a Merry Little Christmas</span>
          </scrolling-track>
        </scrolling-content>

        <scrolling-content speed="30" fade direction="right">
          <scrolling-track>
            <span>Jingle Bell Rock</span>
            <span>The 12 Days of Christmas</span>
            <span>Santa Claus Is Coming to Town</span>
            <span>Jingle Bells</span>
            <span>Santa Tell Me</span>
          </scrolling-track>
        </scrolling-content>

        <scrolling-content speed="70" fade>
          <scrolling-track>
            <span>Do They Know It's Christmas?</span>
            <span>Mistletoe</span>
            <span>Underneath the Tree</span>
            <span>It's the Most Wonderful Time of the Year</span>
          </scrolling-track>
        </scrolling-content>
      </div>
    </div>
  );
}

export default App;
