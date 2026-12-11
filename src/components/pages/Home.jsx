import Categories from "../layout/Categories";

export default function Home() {
  return (
    <main>
      <div className="home-all">
        <h1>Glow of beuty</h1>
        <div className="home-categories-container">
          <Categories categoryStyle="home" />
        </div>
      </div>
    </main>
  );
}
