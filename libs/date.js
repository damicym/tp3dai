export function getCurrentDateNTime(){
    const now = new Date()
    const date = now.toLocaleDateString()
    const time = now.toLocaleTimeString()
    return `Current date: ${date}, Current time: ${time}`
}

export function getFormattedDate(date){
    const newDate = new Date(date)
    return newDate.toLocaleDateString()
}