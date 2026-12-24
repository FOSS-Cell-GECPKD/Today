import { formatWithWeekday } from '../dates'
import { useToday } from '../useToday'

const DateTime = () => {
    return (
        <span className="topbar-date">{formatWithWeekday(useToday())}</span>
    )
}

export default DateTime;
