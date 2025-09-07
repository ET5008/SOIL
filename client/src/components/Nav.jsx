
export default function Nav(){
    return (
        <nav className="flex justify-around items-center p-4 bg-gray-400 px-8 sticky top-0 shadow-2xl z-10">
            <h1 className="text-3xl font-medium">SOIL</h1>
            <ul className="flex gap-4 text-xl items-center">
                <li><a href="#founder">Founders</a></li>
                <li><a href="#events">Events</a></li>
                <li className="px-4 py-2 bg-slate-300 rounded hover:bg-slate-400 cursor-pointer transition-all duration-300">
                    <a href="#">Donate</a>
                </li>
            </ul>
        </nav>
    )
}