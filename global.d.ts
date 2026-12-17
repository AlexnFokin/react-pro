// Обычный SCSS (глобальные стили, без модулей)
declare module "*.scss";

// SCSS-модули (файлы .module.scss, используемые в вашем проекте)
declare module "*.module.scss" {
    const classes: Record<string, string>;
    export default classes;
}
