import Header from "./Header.jsx";

// Kartu di tengah layar untuk halaman login, lupa password, dan reset password.
export default function AuthLayout({ image, imageAlt, imageClassName, title, description, children }) {
  return (
    <div className="flex min-h-screen flex-col justify-between bg-[linear-gradient(135deg,#f3f4f6,#e9eef8)]">
      <Header />

      <main className="absolute top-0 left-0 flex min-h-screen min-w-full items-center justify-center">
        <div className="flex w-full max-w-[350px] items-center justify-evenly rounded-[15px] bg-white p-[22px] shadow-[0_6px_18px_rgba(20,30,60,0.08)] md:max-w-[800px] md:p-[40px]">
          <div>
            <img
              src={image}
              alt={imageAlt}
              className={`hidden w-[300px] md:block ${imageClassName}`}
            />
          </div>

          <div>
            <h2 className="mb-[12px] text-[20px] font-[550] text-black">{title}</h2>
            <p className="mb-[18px] text-[14px] leading-[20px] text-black">{description}</p>
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
