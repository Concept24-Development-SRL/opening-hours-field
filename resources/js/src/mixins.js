import {getExceptionsData, getWeekData, randomString} from "./func";

export var WeekMixin = {
    data: function () {
        return {
            week: getWeekData(this.field.value),
        }
    },
    computed: {
        normalizedWeek() {
            let res = []
           
            for (let [day, value] of Object.entries(this.week)) {
                
                let intervalsData =  [];

                for (let [index, intervals] of Object.entries(value.hours)) {
                    intervalsData.push(intervals);
                }

                res.push({
                    day: day,
                    data: value.data,
                    intervals: normalizeIntervals(intervalsData),
                })
            }

            return res
        },
    },
}

export var ExceptionsMixin = {
    data: function () {
        return {
            exceptions: getExceptionsData(this.field.value),
        }
    },
    computed: {
        normalizedExceptions() {
            let res = []
           
            for (let [date, value] of Object.entries(this.exceptions)) {
                res.push({
                    date: date,
                    intervals: value.hours,
                    data: value.data
                })
            }
          
            return res
        },
    },
}

function normalizeIntervals(intervals) {
    let res = []

    for (let [index, interval] of Object.entries(intervals)) {
        res.push({
            key: randomString(),
            interval: interval,
        })
    }

    return res
}
