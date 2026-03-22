export const env = (varName: string) =>
    import.meta.env[`VITE_${varName}`];
