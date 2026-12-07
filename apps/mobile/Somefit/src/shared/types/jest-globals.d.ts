/**
 * 테스트 전역 타입
 * - jest.setup.js가 주입하는 네비게이션 목을 타입으로 노출한다
 */
declare global {
  var mockNavigation: {
    navigate: jest.Mock;
    goBack: jest.Mock;
  };
}

export {};
