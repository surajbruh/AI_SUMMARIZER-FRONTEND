import { X } from "lucide-react"
import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { getSummariesThunk, setShowSummaries } from "../app/features/summarizer/summarizerSlice"
import { errorToast } from "../utils/toastNotification"
import Summary from "./Summary"
import SummarySkeleton from "./skeletons/SummarySkeleton"

const SummaryList = () => {

    const { summaries, loading } = useSelector(state => state.summarizer)
    const dispatch = useDispatch()

    const handleSummaries = async () => {
        const resultAction = await dispatch(getSummariesThunk())
        console.log(resultAction)
        if (getSummariesThunk.rejected.match(resultAction)) {
            errorToast("Unable to load summaries")
            return
        }
    }

    useEffect(() => {
        handleSummaries()
    }, [dispatch])

    return (
        <div className='absolute top-0 z-55 bg-white w-full md:w-[45vw] lg:w-[30vw] h-screen overflow-y-scroll'>
            <header className="uppercase bg-white font-medium text-2xl sticky top-0 flex justify-between items-center px-3 py-2 shadow-md">
                <h1 className=''>summary list</h1>
                <button onClick={() => dispatch(setShowSummaries(false))}>
                    <X size={36} />
                </button>
            </header>
            <div className="w-full h-max space-y-5 py-2 px-3">
                {
                    loading.fetchingSummaries ?
                        Array.from({ length: 4 }).map((e, index) => <SummarySkeleton key={index} />)
                        :
                        summaries.map((summary) => <Summary key={summary._id} text={summary.originalText} summary={summary.summarizedText} />)
                }
            </div>
        </div>
    )
}

export default SummaryList
