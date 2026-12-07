/**
 * 모바일 앱 Tailwind(NativeWind) 설정
 * - 토큰 정의 원본은 `packages/ui/tailwind.config.cjs` 하나뿐이며 여기서는 preset으로 가져다 쓴다
 * - 앱에서 토큰을 재정의하지 말 것 (두 곳이 어긋나면 core-ui 컴포넌트가 깨진다)
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{js,jsx,ts,tsx}',
    '../../../packages/ui/lib/**/*.{ts,tsx}',
  ],
  presets: [
    require('nativewind/preset'),
    require('../../../packages/ui/tailwind.config.cjs'),
  ],
};
