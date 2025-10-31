export function WelcomeMessage({ name }) {
  if (!name) {
    return <h2>Bitte logge Dich ein!</h2>;
  }
  return <h2>Hallo {name}, schön dass Du da bist!</h2>;
}
