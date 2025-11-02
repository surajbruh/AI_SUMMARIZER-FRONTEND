import { Loader2, Trash2 } from "lucide-react"

const SummaryMenu = ({ deleting, handleClick }) => {

    return (
        <div
            className="absolute top-0 right-0 translate-y-12 shadow-lg rounded-lg 
                       border border-gray-200 bg-white/90 backdrop-blur-sm 
                       transition-all duration-200 ease-in-out 
                       hover:shadow-xl">
            <button
                onClick={handleClick}
                className="uppercase font-medium text-sm sm:text-base px-4 py-2 w-full 
                           flex items-center gap-2 text-gray-700 
                           hover:bg-red-50 hover:text-red-600 
                           active:bg-red-100 rounded-md 
                           transition-all duration-200 ease-in-out"
            >
                {
                    deleting
                        ? <Loader2 className="animate-spin" />
                        : <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
                }
                <span>delete</span>
            </button>
        </div>
    )
}

export default SummaryMenu
