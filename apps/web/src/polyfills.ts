// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Buffer } from 'buffer';

if (typeof window !== 'undefined') {
  (window as unknown as { Buffer: typeof Buffer }).Buffer = Buffer;
}
