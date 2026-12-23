<template>
    <div class="flex items-center gap-2 mt-1">
        <time-input
            :time-prop="from"
            :use-text-inputs="useTextInputs"
            @updateTime="from = $event"
        />
        <span class="text-gray-400 text-sm">—</span>
        <time-input
            :time-prop="to"
            :use-text-inputs="useTextInputs"
            @updateTime="to = $event"
        />
        <button
            type="button"
            class="inline-flex items-center justify-center w-6 h-6 rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
            @click.prevent="$emit('removeInterval')"
            title="Remove"
        >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                <path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" />
            </svg>
        </button>
    </div>
</template>

<script>
import { useTextInputsProp } from '../src/props'
import TimeInput from './TimeInput'

export default {
    components: { TimeInput },

    props: {
        intervalProp: String,
        ...useTextInputsProp,
    },

    emits: ['updateInterval', 'removeInterval'],

    data() {
        return { interval: this.intervalProp }
    },

    computed: {
        from: {
            get() { return this.interval.split('-')[0] },
            set(v) { this.interval = [v, this.to].join('-') },
        },
        to: {
            get() { return this.interval.split('-')[1] },
            set(v) { this.interval = [this.from, v].join('-') },
        },
    },

    watch: {
        interval(value) {
            this.$emit('updateInterval', value)
        },
    },
}
</script>
