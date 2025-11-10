
const isEmpty = (value) => !value || !value.toString().trim();


const isPositiveNumber = (value) => !isNaN(value) && Number(value) > 0;


export const validateProduct = (data) => {
  const errors = {};

  if (isEmpty(data.name)) {
    errors.name = "El nombre del producto es obligatorio.";
  } else if (data.name.length < 3) {
    errors.name = "El nombre debe tener al menos 3 caracteres.";
  }

  if (isEmpty(data.description)) {
    errors.description = "La descripción es obligatoria.";
  } else if (data.description.length < 10) {
    errors.description = "La descripción debe tener al menos 10 caracteres.";
  }

  if (isEmpty(data.price)) {
    errors.price = "El precio es obligatorio.";
  } else if (!isPositiveNumber(data.price)) {
    errors.price = "El precio debe ser un número mayor que cero.";
  }

  if (!data.category_id) {
    errors.category_id = "Debes seleccionar una categoría.";
  }

  return errors;
};

export const validateCategory = (data) => {
  const errors = {};

  if (isEmpty(data.name)) {
    errors.name = "El nombre de la categoría es obligatorio.";
  } else if (data.name.length < 3) {
    errors.name = "El nombre de la categoría debe tener al menos 3 caracteres.";
  }

  return errors;
};
