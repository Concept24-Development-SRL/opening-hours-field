<template>
    <div class="opening-hours-week">
        <h4 class="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-3">
            {{ __('Week') }}
        </h4>

        <div class="divide-y divide-gray-100 dark:divide-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <div
                v-for="day in week"
                :key="day.day"
                class="flex items-start gap-4 px-4 py-3 bg-white dark:bg-gray-800"
            >
                <!-- Day name -->
                <div class="w-28 shrink-0">
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {{ __(capitalizeFirstLetter(day.day)) }}
                    </span>
                </div>

                <!-- Intervals -->
                <div class="flex-1 min-w-0">
                    <div v-if="editable">
                        <div v-if="Object.values(day.intervals).length">
                            <interval-input
                                v-for="(interval, index) in day.intervals"
                                :key="interval.key"
                                :interval-prop="interval.interval"
                                :use-text-inputs="useTextInputs"
                                @updateInterval="$emit('updateInterval', 'week', day.day, index, $event)"
                                @removeInterval="$emit('removeInterval', 'week', day.day, index)"
                            />
                        </div>
                        <span v-else class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 mt-1">
                            {{ __('Closed') }}
                        </span>

                        <data-input
                            :data-prop="day.data"
                            @updateIntervalData="$emit('updateIntervalData', 'week', day.day, 0, $event)"
                        />
                    </div>
                    <div v-else>
                        <div v-if="Object.values(day.intervals).length">
                            <span
                                v-for="(interval, index) in day.intervals"
                                :key="index"
                                class="inline-block text-sm text-gray-700 dark:text-gray-300 mr-2"
                            >{{ interval.interval }}</span>
                        </div>
                        <span v-else class="text-sm text-gray-400">{{ __('Closed') }}</span>
                        <div v-if="day.data" class="text-xs text-gray-500 mt-1" v-html="day.data"></div>
                    </div>
                </div>

                <!-- Actions -->
                <div v-if="editable" class="flex items-center gap-1 pt-1 shrink-0">
                    <button
                        type="button"
                        class="inline-flex items-center justify-center w-7 h-7 rounded-full text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition"
                        @click.prevent="$emit('addInterval', 'week', day.day)"
                        title="Add interval"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                        </svg>
                    </button>
                    <button
                        v-if="Object.values(day.intervals).length"
                        type="button"
                        class="inline-flex items-center justify-center w-7 h-7 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                        @click.prevent="$emit('removeAllIntervals', 'week', day.day)"
                        title="Clear all intervals"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                            <path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clip-rule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
import IntervalInput from './IntervalInput'
import DataInput from './DataInput'
import { editableProp, useTextInputsProp, weekProp } from '../src/props'
import { capitalizeFirstLetter } from '../src/func'

export default {
    components: { IntervalInput, DataInput },

    props: {
        ...weekProp,
        ...editableProp,
        ...useTextInputsProp,
    },

    emits: ['updateInterval', 'updateIntervalData', 'removeInterval', 'addInterval', 'removeAllIntervals'],

    methods: {
        capitalizeFirstLetter,
    },
}
</script>
