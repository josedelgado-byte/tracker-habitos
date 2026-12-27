import { Html5Qrcode } from 'html5-qrcode';

export interface QrScannerController {
  start: (onDecoded: (decodedText: string) => void | Promise<void>) => Promise<void>;
  stop: () => Promise<void>;
}

export function createHabitQrScanner(containerId: string): QrScannerController {
  let scanner: Html5Qrcode | null = null;
  let running = false;

  const stop = async () => {
    if (!scanner || !running) return;
    try {
      await scanner.stop();
      await scanner.clear();
    } finally {
      running = false;
    }
  };

  const start = async (onDecoded: (decodedText: string) => void | Promise<void>) => {
    if (running) return;
    scanner = new Html5Qrcode(containerId);
    running = true;

    await scanner.start(
      { facingMode: 'environment' },
      { fps: 10, qrbox: { width: 240, height: 240 } },
      async (decodedText) => {
        await stop();
        await onDecoded(decodedText);
      },
      () => {
        // Ignorar frames sin QR detectado
      }
    );
  };

  return { start, stop };
}
