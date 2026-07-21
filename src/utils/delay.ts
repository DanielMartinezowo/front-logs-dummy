// Simula latencia de red. Útil para pruebas con datos mock.
const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const randomDelay = (min: number, max: number) => {
  const randomTime = Math.floor(Math.random() * (max - min + 1)) + min;
  return delay(randomTime);
};

export { delay, randomDelay };
