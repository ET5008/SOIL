import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';

export default function EventContainer({children}){
    return(
        <section id='events' className="flex flex-col items-center justify-center h-screen space-y-4">
            <h2 className="text-4xl font-medium">Our Events</h2>
            <div className="flex flex-row space-x-10 p-12 mx-12 items-center">
                <button className='p-2 hover:bg-slate-300 rounded-full'><ChevronLeftIcon sx={{fontSize: 30}} /></button>
                {children}
                <button className='p-2 hover:bg-slate-300 rounded-full'><ChevronRightIcon sx={{fontSize: 30}} /></button>
            </div>
        </section>
    )
}