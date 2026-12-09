/**
 * 모바일 앱 Tailwind(NativeWind) 설정
 * - 토큰 정의 원본은 `packages/ui/tailwind.theme.cjs` 하나뿐이며 여기서는 그 theme만 가져다 쓴다
 * - `nativewind/preset`은 반드시 이 파일 기준으로 require 할 것.
 *   packages/ui의 config를 통째로 require 하면 그쪽 워크스페이스의 nativewind(tailwindcss 4.x)가
 *   끌려와 preset 로딩이 깨진다
 */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './App.tsx',
    './src/**/*.{js,jsx,ts,tsx}',
    '../../../packages/ui/lib/**/*.{ts,tsx}',
  ],
  presets: [require('nativewind/preset')],
  ...require('../../../packages/ui/tailwind.theme.cjs'),
};
