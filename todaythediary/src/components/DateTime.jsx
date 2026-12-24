import React from 'react'
import { formatWithWeekday } from '../dates'
import { useToday } from '../useToday'
// These three are for components/diarypage
let dt = new Date()
const weekDays = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const monthNames = ["Jan", "Feb","Mar","Apr","May","Jun", "Jul","Aug","Sep","Oct", "Nov", "Dec"];
const DateTime = () => {
    return (
        <span className="topbar-date">{formatWithWeekday(useToday())}</span>
    )
}

export {dt, weekDays, monthNames};
export default DateTime;