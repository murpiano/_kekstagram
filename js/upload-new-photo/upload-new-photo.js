const FILE_TYPES = ['.jpg', '.jpeg', '.png'];

const photoPreview = document.querySelector('.img-upload__preview img');
const photoPreviewEffects = document.querySelectorAll('.effects__preview');

let previewUrl;

const updatePhoto = (file) => {
  if (previewUrl) {
    URL.revokeObjectURL(previewUrl);
  }
  const url = URL.createObjectURL(file);
  previewUrl = url;
  const filtersBackground = `url(${url})`;

  photoPreview.src = url;
  photoPreviewEffects.forEach((it) => {
    it.style.backgroundImage = filtersBackground;
  });
};

const validateExt = (fileName) => {
  fileName = fileName.toLowerCase();
  return FILE_TYPES.some((ext) => fileName.endsWith(ext));
};

export const parsePhoto = (file) => {
  if (file && validateExt(file.name)) {
    updatePhoto(file);
    return true;
  }

  return false;
};
