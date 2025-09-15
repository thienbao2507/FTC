import Link from 'next/link';

export default function RegisterPage() {
  return (
    <main className="min-h-dvh grid place-items-center p-6">
      <div className="w-full max-w-md text-center space-y-6 border rounded-2xl p-8">
        <h1 className="text-xl font-semibold">Đăng ký</h1>
        <p className="text-sm text-gray-600">
          Tính năng đăng ký sẽ được mở sau. Hiện tại vui lòng liên hệ QTV để cấp tài khoản,
          hoặc dùng tài khoản đã có để đăng nhập.
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link href="/login" className="px-4 py-2 rounded-xl border hover:bg-gray-50">
            Về trang đăng nhập
          </Link>
        </div>
      </div>
    </main>
  );
}
