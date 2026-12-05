// vite.config.mjs — cài đặt cho Vite ("bếp thử" khi viết code, và "đóng gói" khi đăng web)
import { defineConfig } from 'vite'

export default defineConfig({
  // Trang web thật nằm ở https://namhg511.github.io/nihao-tieng-trung/
  // nên mọi đường dẫn tới file CSS/JS phải bắt đầu bằng /nihao-tieng-trung/.
  // Khi chạy thử trên máy (npm run dev) thì không cần, nên chỉ đặt lúc đóng gói (build).
  base: process.env.NODE_ENV === 'production' ? '/nihao-tieng-trung/' : '/',
})
