export default function Events({title, description}){
    return(
        <div className="flex flex-col text-left p-6 bg-slate-300 rounded-lg w-[20vw]">
            <h3 className="text-2xl font-medium">{title}</h3>
            <p className="text-lg"><b>{title}</b>{description}</p>
        </div>
    )
}