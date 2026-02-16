export const getPositionForIndex = (index: number, total: number): [number, number, number] => {
  const spacing = 0.55; 
  const phi = Math.acos(1 - 2 * (index / total));
  const theta = Math.PI * (1 + Math.sqrt(5)) * index;
  const r = Math.pow(index + 1, 0.4) * spacing;

  return [
    r * Math.sin(phi) * Math.cos(theta),
    r * Math.sin(phi) * Math.sin(theta),
    r * Math.cos(phi)
  ];
};
