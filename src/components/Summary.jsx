import { EllipsisVertical } from "lucide-react"
import { useState } from "react"
import SummaryMenu from "./SummaryMenu"
import { useDispatch, useSelector } from "react-redux"
import { deleteSummaryThunk } from "../app/features/summarizer/summarizerSlice"
import { errorToast, successToast } from "../utils/toastNotification"
import { formatDate } from "../utils/utils"

const Summary = ({ summary }) => {

    const [showMenu, setShowMenu] = useState(false)

    const { loading } = useSelector(state => state.summarizer)
    const dispatch = useDispatch()

    const formattedDate = () => (formatDate(summary.createdAt)).toUpperCase()

    const handleClick = async () => {
        const resultAction = await dispatch(deleteSummaryThunk(summary._id))
        console.log(resultAction)

        if (deleteSummaryThunk.fulfilled.match(resultAction)) {
            successToast("Summary deleted successfully")
            setShowMenu(false)
            return
        }

        if (deleteSummaryThunk.rejected.match(resultAction)) {
            const message = resultAction.payload?.message || resultAction.payload?.errors?.[0] || "Unable to delete summary"
            errorToast(message)
        }
    }

    return (
        <div className="shadow-lg bg-(--bg-note) border border-(--bg-note) ">
            <div className="bg-green-500 relative flex p-2">
                <button
                    onClick={() => setShowMenu(!showMenu)}
                    className="ml-auto relative">
                    <EllipsisVertical />
                </button>
                {
                    showMenu &&
                    <SummaryMenu deleting={loading.deleting} handleClick={handleClick} />
                }

            </div>
            <div className="p-3 flex flex-col space-y-3 md:space-y-5">
                <section className="text-[1rem] leading-[1.3rem] line-clamp-5">
                    <h1 className="font-medium uppercase">original text:</h1>
                    <p>{summary.originalText}</p>
                </section>
                <section className="text-[1rem] leading-[1.3rem] line-clamp-3">
                    <h1 className="font-medium uppercase">summarized text:</h1>
                    <p>{summary.summarizedText}</p>
                </section>
                <span className="italic font-medium ml-auto text-sm">
                    {
                        formattedDate()
                    }
                </span>
            </div>
        </div>
    )
}

export default Summary
