function WebGLClipping(properties) {
  this.setState = function (material, camera, useCache) {
    if (
      !localClippingEnabled ||
      planes === null ||
      planes.length === 0 ||
      (renderingShadows && !clipShadows)
    ) {
      if (renderingShadows) {
        projectPlanes();
      } else {
        resetGlobalState();
      }
    } else {
    }
  };

  function resetGlobalState() {
    if (uniform.value !== globalState) {
      uniform.value = globalState;
    }
  }
}
function WebGLTextures(
  _gl,
  extensions,
  state,
  properties,
  capabilities,
  utils,
  info,
) {
  function uploadTexture(textureProperties, texture, slot) {
    if (source.version !== sourceProperties.__version || forceUpload === true) {
      if (texture.isDepthTexture) {
      } else if (texture.isDataTexture) {
      } else if (texture.isCompressedTexture) {
        if (texture.isCompressedArrayTexture) {
        } else {
          for (let i = 0, il = mipmaps.length; i < il; i++) {
            if (texture.format !== RGBAFormat) {
            } else {
              if (useTexStorage) {
                if (dataReady) {
                  state.texSubImage2D();
                }
              } else {
                state.texImage2D();
              }
            }
          }
        }
      } else if (texture.isDataArrayTexture) {
      } else if (texture.isData3DTexture) {
      } else if (texture.isFramebufferTexture) {
      } else if (texture.isHTMLTexture) {
      } else {
      }
    }
  }
}
class WebGLRenderer {
  constructor(parameters = {}) {
    try {
      initGLContext();
    } catch (e) {}

    function initGLContext() {
      clipping = new WebGLClipping();
    }
  }
}
export { WebGLRenderer };
