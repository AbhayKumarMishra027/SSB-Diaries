import type { ShaderMaterial } from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

import { PhotoTransition } from "./photo-transition";
import type { LoadedPhoto } from "./photo-viewport";

export const viewHeight = 2 * Math.tan((39 * Math.PI) / 360) * 5;

const vertex = `
varying vec2 vPhotoUv;
void main(){
  vPhotoUv=uv;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}
`;

const fragment = `
uniform sampler2D currentPhoto;
uniform sampler2D previousPhoto;
uniform float frameAspect;
uniform float currentAspect;
uniform float previousAspect;
uniform vec2 currentFocus;
uniform vec2 previousFocus;
uniform float reveal;
varying vec2 vPhotoUv;

vec2 cover(vec2 uv, float aspect, vec2 focus) {
  vec2 region=vec2(min(frameAspect/aspect,1.),min(aspect/frameAspect,1.));
  return uv*region+(1.-region)*focus;
}

void main() {
  vec3 before=texture2D(previousPhoto,cover(vPhotoUv,previousAspect,previousFocus)).rgb;
  vec3 after=texture2D(currentPhoto,cover(vPhotoUv,currentAspect,currentFocus)).rgb;
  float progress=smoothstep(0.,1.,reveal);
  vec3 color=mix(before,after,progress);
  float luma=dot(color,vec3(.2126,.7152,.0722));
  color=mix(color,vec3(luma),.09)*vec3(1.025,1.0,.968);
  gl_FragColor=vec4(color,1.);
  #include <colorspace_fragment>
}
`;

export function PhotoPlane({
  photo,
  onFailure,
}: {
  photo: LoadedPhoto;
  onFailure: () => void;
}) {
  const invalidate = useThree((state) => state.invalidate);
  const aspect = useThree(
    (state) => state.size.width / Math.max(1, state.size.height),
  );
  const transition = useMemo(() => new PhotoTransition(), []);
  const ready = useRef<number | undefined>(undefined);
  const material = useRef<ShaderMaterial>(null);
  useLayoutEffect(() => {
    if (material.current) {
      transition.attach(
        material.current.uniforms as PhotoTransition["initialUniforms"],
      );
    }
  }, [transition]);

  useEffect(() => {
    transition.setAspect(aspect);
    invalidate();
  }, [aspect, invalidate, transition]);

  useEffect(() => {
    let stale = false;
    void createImageBitmap(photo.image, { imageOrientation: "flipY" })
      .then((bitmap) => {
        if (stale) {
          bitmap.close();
          return;
        }
        transition.show(bitmap, photo.service);
        invalidate();
      })
      .catch(() => {
        if (!stale) onFailure();
      });
    return () => {
      stale = true;
    };
  }, [photo, invalidate, onFailure, transition]);

  useEffect(
    () => () => {
      transition.dispose();
      if (ready.current !== undefined) cancelAnimationFrame(ready.current);
      ready.current = undefined;
    },
    [transition],
  );

  useFrame(({ gl }, delta) => {
    if (transition.ready && ready.current === undefined) {
      ready.current = requestAnimationFrame(() => {
        gl.domElement.dataset.rendered = "true";
      });
    }
    if (transition.advance(delta)) invalidate();
  });

  return (
    <mesh>
      <planeGeometry args={[viewHeight * aspect * 1.05, viewHeight * 1.05]} />
      <shaderMaterial
        ref={material}
        vertexShader={vertex}
        fragmentShader={fragment}
        uniforms={transition.initialUniforms}
        toneMapped={false}
      />
    </mesh>
  );
}
