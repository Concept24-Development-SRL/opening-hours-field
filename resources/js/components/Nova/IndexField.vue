<template>
    <div class="text-sm">
        <div v-if="openDays.length === 0" class="inline-flex items-center gap-1 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="w-3.5 h-3.5 text-red-400"><path fill-rule="evenodd" d="M8 15A7 7 0 1 0 8 1a7 7 0 0 0 0 14Zm2.78-4.22a.75.75 0 0 1-1.06 0L8 9.06l-1.72 1.72a.75.75 0 1 1-1.06-1.06L6.94 8 5.22 6.28a.75.75 0 0 1 1.06-1.06L8 6.94l1.72-1.72a.75.75 0 1 1 1.06 1.06L9.06 8l1.72 1.72a.75.75 0 0 1 0 1.06Z" clip-rule="evenodd"/></svg>
            Închis toate zilele
        </div>
        <div v-else>
            <div class="flex flex-wrap gap-1 mb-1">
                <span
                    v-for="day in weekSummary"
                    :key="day.label"
                    class="inline-flex items-center px-1.5 py-0.5 rounded text-xs font-medium"
                    :class="day.open ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-700 text-gray-400'"
                    :title="day.open ? day.hours : 'Închis'"
                >{{ day.label }}</span>
            </div>
            <div class="text-xs text-gray-500 dark:text-gray-400">
                {{ openDays[0].hours }}
                <span v-if="openDays.length > 1" class="text-gray-400"> · {{ openDays.length }} zile</span>
            </div>
        </div>
    </div>
</template>

<script>
import { WeekMixin } from '../../src/mixins'

const SHORT = { monday: 'Lu', tuesday: 'Ma', wednesday: 'Mi', thursday: 'Jo', friday: 'Vi', saturday: 'Sâ', sunday: 'Du' }

export default {
    mixins: [WeekMixin],

    props: ['resourceName', 'field'],

    computed: {
        weekSummary() {
            return this.normalizedWeek.map(day => ({
                label: SHORT[day.day] || day.day.slice(0, 2),
                open: Object.values(day.intervals).length > 0,
                hours: Object.values(day.intervals).map(i => i.interval).join(', '),
            }))
        },
        openDays() {
            return this.weekSummary.filter(d => d.open)
        },
    },
}
</script>
