// Ambient declarations for side-effect imports of non-code assets.
// Needed because tsconfig uses "moduleResolution": "bundler", which requires
// a type declaration for side-effect imports like `import "@/styles/globals.css"`.
// Next.js types cover CSS Modules (*.module.css) but not plain global CSS.
declare module "*.css";
