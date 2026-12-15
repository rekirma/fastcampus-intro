import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    // tsconfig의 경로 별칭(@/* → src/*)을 테스트에서도 그대로 사용
    tsconfigPaths: true,
  },
  test: {
    // 브라우저 대신 jsdom으로 DOM을 흉내 내서 컴포넌트를 렌더링
    environment: "jsdom",
    // describe/it/expect를 import 없이 사용 (RTL 자동 cleanup도 이 설정에 의존)
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    // main 브랜치(스캐폴드)에는 아직 테스트 파일이 없으므로 CI가 실패하지 않게 한다
    passWithNoTests: true,
  },
});
