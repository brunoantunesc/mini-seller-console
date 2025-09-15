export function simulateServerConvert(): Promise<void> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Simular falha aleatória com 50% de chance
      const fail = Math.random() < 0.5;
      fail ? reject(new Error("Server error")) : resolve();
    }, 1000);
  });
}
