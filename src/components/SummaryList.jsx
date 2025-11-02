import { X } from "lucide-react"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getSummariesThunk, setShowSummaries, } from "../app/features/summarizer/summarizerSlice"
import { errorToast } from "../utils/toastNotification"
import Summary from "./Summary"
import SummarySkeleton from "./skeletons/SummarySkeleton"

const SummaryList = () => {
    const { summaries, loading } = useSelector((state) => state.summarizer)
    const dispatch = useDispatch()

    const handleSummaries = async () => {
        const resultAction = await dispatch(getSummariesThunk())
        if (getSummariesThunk.rejected.match(resultAction)) {
            errorToast("Unable to load summaries")
            return
        }
    }

    useEffect(() => {
        handleSummaries()
    }, [])

    return (
        <div
            className="fixed top-0 right-0 z-60 w-full sm:w-[60vw] md:w-[45vw] lg:w-[30vw]
                 h-screen bg-white shadow-2xl overflow-y-auto 
                 border-l border-gray-200 
                 animate-slideIn transition-all duration-300 ease-in-out"
        >
            <header
                className="sticky top-0 z-65 bg-white shadow-md flex justify-between items-center 
                   px-4 py-3 border-b border-gray-100"
            >
                <h1 className="uppercase font-semibold text-lg sm:text-xl">summary list</h1>
                <button
                    onClick={() => dispatch(setShowSummaries(false))}
                    className="p-2 rounded-full hover:bg-gray-100 active:scale-95 
                     transition-all duration-200 ease-in-out"
                    aria-label="Close summary list"
                >
                    <X size={28} className="text-gray-700" />
                </button>
            </header>
            <div className="w-full h-max space-y-5 py-3 px-4">
                {loading.fetchingSummaries ? (
                    Array.from({ length: 4 }).map((_, index) => (
                        <SummarySkeleton key={index} />
                    ))
                ) : summaries.length > 0 ? (
                    summaries.map((summary) => (
                        <Summary
                            key={summary._id}
                            text={summary.originalText}
                            summary={summary.summarizedText}
                        />
                    ))
                ) : (
                    <div className="text-center text-gray-500 italic py-10">
                        No summaries found
                    </div>
                )}
            </div>
        </div>
    )
}

export default SummaryList
