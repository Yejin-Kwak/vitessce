import { i as inflate_1 } from "./pako.esm-ByZNE5QS.js";
import { b5 as BaseDecoder } from "./index-ekjyqL04.js";
class DeflateDecoder extends BaseDecoder {
  decodeBlock(buffer) {
    return inflate_1(new Uint8Array(buffer)).buffer;
  }
}
export {
  DeflateDecoder as default
};
