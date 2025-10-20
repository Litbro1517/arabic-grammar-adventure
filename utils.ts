
export const determineLevel = (pts: number): number => {
    if (pts >= 200) return 5;
    if (pts >= 150) return 4;
    if (pts >= 100) return 3;
    if (pts >= 50) return 2;
    return 1;
};
