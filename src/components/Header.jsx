const Header = ({name, course}) => {
  return (
    <>
        <header className="fixed top-0 left-0 w-full flex justify-between items-center p-5 gap-4 bg-blue-500 text-white shadow-blue-950 shadow-md">
            <section className="text-lg font-bold ml-6 text-shadow-lg/30">
                <h1>AGOT's Express</h1>
            </section>
            <section className="flex gap-6 text-md cursor-pointer font-bold text-shadow-lg/30 "> 
                <a className=" hover:text-red-500">About Us</a>
                <a className=" hover:text-red-500">Contact Us</a>
                <a className=" hover:text-red-500">Know More</a>
            </section>
            <section className="flex gap-4 text-lg font-bold mr-6 text-shadow-lg/30">
                <h1>{name}</h1>
                <h1>{course}</h1>
            </section>
        </header>
    </>
  );
};

export default Header;
    