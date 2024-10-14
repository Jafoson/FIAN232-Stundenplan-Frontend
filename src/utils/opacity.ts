export const addOpacityfromColors = (rgb: string, opacity: number) => {
    return rgb.replace("rgb", "rgba").replace(")", `, ${opacity})`);
  };