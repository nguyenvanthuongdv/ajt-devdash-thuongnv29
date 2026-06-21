# AJT DevDash — Product Dashboard

> **Tác giả:** thuongnv29

Ứng dụng **Product Dashboard** là một Single Page Application (SPA) được xây dựng bằng **TypeScript + Vite**, hiển thị danh sách sản phẩm lấy từ API [dummyjson.com](https://dummyjson.com). Người dùng có thể xem tổng quan sản phẩm dưới dạng lưới (grid), tìm kiếm theo tên, lọc theo danh mục, và xem chi tiết từng sản phẩm.

---

## 📸 Ảnh chụp màn hình

### Trang Dashboard (danh sách sản phẩm)

![Dashboard](./screenshots/dashboard.png)

### Trang Chi tiết sản phẩm

![Product Detail](./screenshots/detail.png)

---

## 🚀 Hướng dẫn chạy & build dự án

### Yêu cầu hệ thống

| Công cụ  | Phiên bản tối thiểu |
| -------- | -------------------- |
| Node.js  | >= 18                |
| npm      | >= 9                 |

### Cài đặt dependencies

```bash
git clone <repository-url>
cd ajt-devdash-thuongnv29
npm install
```

### Chạy ở chế độ phát triển (Development)

```bash
npm run dev
```

Ứng dụng sẽ chạy tại: [http://localhost:5173](http://localhost:5173)

### Build production

```bash
npm run build
```

Kết quả build sẽ nằm trong thư mục `dist/`.

### Xem trước bản build (Preview)

```bash
npm run preview
```

---

## ✅ Danh sách tính năng đã hoàn thiện

### 🟢 Pass — Các tính năng cơ bản

| #  | Tính năng                                                                 | Trạng thái |
| -- | ------------------------------------------------------------------------- | ---------- |
| 1  | Gọi API lấy danh sách sản phẩm từ `dummyjson.com/products`               | ✅ Đã xong |
| 2  | Hiển thị danh sách sản phẩm dạng lưới (grid) với ảnh, tên, giá           | ✅ Đã xong |
| 3  | Xử lý trạng thái Loading khi đang tải dữ liệu                           | ✅ Đã xong |
| 4  | Xử lý trạng thái Error khi gọi API thất bại                             | ✅ Đã xong |
| 5  | Code được tổ chức rõ ràng, tách module (api, ui, state, types, utils)    | ✅ Đã xong |
| 6  | Sử dụng TypeScript với kiểu dữ liệu rõ ràng (interfaces, types)         | ✅ Đã xong |

### 🟡 Good — Các tính năng nâng cao

| #  | Tính năng                                                                 | Trạng thái |
| -- | ------------------------------------------------------------------------- | ---------- |
| 7  | Tìm kiếm sản phẩm theo tên (search) với debounce 400ms                  | ✅ Đã xong |
| 8  | Lọc sản phẩm theo danh mục (category filter) từ API categories           | ✅ Đã xong |
| 9  | Trang chi tiết sản phẩm (detail page) hiển thị đầy đủ thông tin          | ✅ Đã xong |
| 10 | Điều hướng SPA bằng hash routing (`#/product/:id`)                       | ✅ Đã xong |
| 11 | Nút quay lại từ trang chi tiết về danh sách                              | ✅ Đã xong |

### 🔴 Excellent — Các tính năng xuất sắc

| #  | Tính năng                                                                 | Trạng thái   |
| -- | ------------------------------------------------------------------------- | ------------ |
| 12 | Lazy loading ảnh sản phẩm (`loading="lazy"`)                             | ✅ Đã xong   |
| 13 | Responsive grid layout (auto-fill, minmax)                                | ✅ Đã xong   |
| 14 | State management pattern (discriminated union cho AppState)               | ✅ Đã xong   |

---

## 🏗️ Cấu trúc dự án

```
ajt-devdash-thuongnv29/
├── index.html              # Entry HTML
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript config
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── screenshots/
│   ├── dashboard.png       # Ảnh chụp trang dashboard
│   └── detail.png          # Ảnh chụp trang chi tiết
└── src/
    ├── main.ts             # Khởi tạo app, fetch dữ liệu
    ├── api.ts              # Hàm gọi API (fetchProducts, fetchCategories)
    ├── types.ts            # Định nghĩa kiểu (Product, Category, ...)
    ├── state.ts            # Quản lý trạng thái ứng dụng (AppState)
    ├── ui.ts               # Render giao diện (dashboard, detail, routing)
    ├── utils.ts            # Hàm tiện ích (debounce)
    └── style.css           # CSS cho toàn bộ ứng dụng
```

---

## 🛠️ Công nghệ sử dụng

- **TypeScript** — Ngôn ngữ lập trình chính
- **Vite** — Build tool & dev server
- **Vanilla DOM** — Không sử dụng framework UI (React, Vue, ...)
- **DummyJSON API** — Nguồn dữ liệu sản phẩm
