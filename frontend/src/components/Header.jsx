const Header = () => {
  return (
    <header className="">
      <div className="flex flex-col items-center md:flex-row md:justify-between">
        <div className="flex flex-col items-start gap-4 ">
          <h1 className="header_title text-3xl text-right w-55 leading-12 md:text-5xl md:w-88 md:leading-20">
            مدیریت هوشمند کتابخانه شما
          </h1>
          <h6 className="text-xl">
            ساده، سریع و مدرن برای کتابخانه های امروزی
          </h6>
          <div className="flex mx-auto items-center gap-4 md:mx-0">
            <button className="px-4 py-2 border-neutral-950 border-2 rounded-lg">
              شروع رایگان
            </button>
            <button className="px-4 py-2 bg-neutral-950 text-white rounded-lg">
              مشاهده دمو
            </button>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <img
            className="w-full"
            src="../public/image/librarian.png"
            alt="librarian"
          />
        </div>
      </div>
    </header>
  );
};
export default Header;
