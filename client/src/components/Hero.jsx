export default function Hero(){
    return(
        <section id="hero" className="flex flex-col items-center justify-center h-screen space-y-4">
            <h2 className="text-4xl font-medium">Our Mission</h2>
            <p className="text-2xl text-center w-[90vw] md:w-[70vw] lg:w-[50vw]">Lorem ipsum dolor sit amet consectetur adipisicing elit. Ducimus eius voluptate voluptatibus id, esse delectus, iure dolor accusamus aut nisi deleniti rem dignissimos tenetur quas earum quam praesentium nemo molestiae?</p>
            <button className="px-4 py-2 text-xl bg-slate-300 rounded hover:bg-slate-400 cursor-pointer transition-all duration-300">Donate</button>
        </section>
    )
}