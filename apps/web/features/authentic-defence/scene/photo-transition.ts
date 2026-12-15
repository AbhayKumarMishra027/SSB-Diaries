import { SRGBColorSpace, Texture, Vector2 } from "three";
import { services } from "../services";
import type { Service } from "../services";

interface PictureTexture {
  texture: Texture;
  bitmap: ImageBitmap;
  ratio: number;
  focus: Vector2;
}

export class PhotoTransition {
  private previous: PictureTexture | null = null;
  private current: PictureTexture | null = null;

  readonly initialUniforms = {
    currentPhoto: { value: null as Texture | null },
    previousPhoto: { value: null as Texture | null },
    currentAspect: { value: 1 },
    previousAspect: { value: 1 },
    currentFocus: { value: new Vector2() },
    previousFocus: { value: new Vector2() },
    reveal: { value: 1 },
    frameAspect: { value: 1 },
  };

  private liveUniforms = this.initialUniforms;

  attach(uniforms: PhotoTransition["initialUniforms"]) {
    this.liveUniforms = uniforms;
  }

  get ready() {
    return this.current !== null;
  }

  setAspect(aspect: number) {
    this.liveUniforms.frameAspect.value = aspect;
  }

  show(bitmap: ImageBitmap, service: Service) {
    const texture = new Texture(bitmap);
    texture.colorSpace = SRGBColorSpace;
    texture.needsUpdate = true;
    const [x, y] = services[service].focus;
    const next = {
      texture,
      bitmap,
      ratio: bitmap.width / bitmap.height,
      focus: new Vector2(x, 1 - y),
    };

    release(this.previous);
    this.previous = this.current;
    this.current = next;
    const prior = this.previous ?? next;
    this.liveUniforms.previousPhoto.value = prior.texture;
    this.liveUniforms.previousAspect.value = prior.ratio;
    this.liveUniforms.previousFocus.value.copy(prior.focus);
    this.liveUniforms.currentPhoto.value = next.texture;
    this.liveUniforms.currentAspect.value = next.ratio;
    this.liveUniforms.currentFocus.value.copy(next.focus);
    this.liveUniforms.reveal.value = this.previous ? 0 : 1;
  }

  advance(delta: number) {
    if (!this.previous) return false;
    const blend = this.liveUniforms.reveal;
    blend.value = Math.min(1, blend.value + Math.min(delta, 0.04) / 0.52);
    if (blend.value < 1) return true;
    this.liveUniforms.previousPhoto.value =
      this.liveUniforms.currentPhoto.value;
    release(this.previous);
    this.previous = null;
    return false;
  }

  dispose() {
    release(this.previous);
    release(this.current);
    this.previous = null;
    this.current = null;
    this.liveUniforms.previousPhoto.value = null;
    this.liveUniforms.currentPhoto.value = null;
  }
}

function release(picture: PictureTexture | null) {
  picture?.texture.dispose();
  picture?.bitmap.close();
}
