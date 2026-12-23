<template>
    <div class="opening-hours-exceptions mt-6">
        <div class="flex items-center justify-between mb-3">
            <h4 class="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                {{ __('Exceptions') }}
            </h4>
            <button
                v-if="editable"
                type="button"
                class="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-lg border border-primary-500 text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition"
                @click.prevent="$emit('addException')"
            >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-3.5 h-3.5">
                    <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                </svg>
                {{ __('Add exception') }}
            </button>
        </div>

        <div v-if="exceptions.length" class="divide-y divide-gray-100 dark:divide-gray-700 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <div
                v-for="exception in exceptions"
                :key="exception.date"
                class="flex items-start gap-4 px-4 py-3 bg-white dark:bg-gray-800"
            >
                <!-- Date -->
                <div class="w-44 shrink-0">
                    <div v-if="editable">
                        <date-input
                            :date-prop="exception.date"
                            :use-text-inputs="useTextInputs"
                            @updateDate="$emit('renameException', exception.date, $event)"
                        />
                    </div>
                    <span v-else class="text-sm font-medium text-gray-700 dark:text-gray-300">{{ exception.date }}</span>
                </div>

                <!-- Intervals -->
                <div class="flex-1 min-w-0">
                    <div v-if="editable">
                        <div v-if="Object.values(exception.intervals).length">
                            <interval-input
                                v-for="(interval, index) in exception.intervals"
                                :key="index"
                                :interval-prop="interval"
                                :use-text-inputs="useTextInputs"
                                @updateInterval="$emit('updateInterval', 'exceptions', exception.date, index, $event)"
                                @removeInterval="$emit('removeInterval', 'exceptions', exception.date, index)"
                            />
                        </div>
                        <span v-else class="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 mt-1">
                            {{ __('Closed') }}
                        </span>

                        <data-input
                            :data-prop="exception.data"
                            @updateIntervalData="$emit('updateIntervalData', 'exceptions', exception.date, 0, $event)"
                        />
                    </div>
                    <div v-else>
                        <div v-if="Object.values(exception.intervals).length">
                            <span
                                v-for="(interval, index) in exception.intervals"
                                :key="index"
                                class="inline-block text-sm text-gray-700 dark:text-gray-300 mr-2"
                            >{{ interval }}</span>
                        </div>
                        <span v-else class="text-sm text-gray-400">{{ __('Closed') }}</span>
                        <div v-if="exception.data" class="text-xs text-gray-500 mt-1">{{ exception.data }}</div>
                    </div>
                </div>

                <!-- Actions -->
                <div v-if="editable" class="flex items-center gap-1 pt-1 shrink-0">
                    <button
                        type="button"
                        class="inline-flex items-center justify-center w-7 h-7 rounded-full text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition"
                        @click.prevent="$emit('addInterval', 'exceptions', exception.date)"
                        title="Add interval"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                            <path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" />
                        </svg>
                    </button>
                    <button
                        type="button"
                        class="inline-flex items-center justify-center w-7 h-7 rounded-full text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
                        @click.prevent="$emit('removeException', exception.date)"
                        title="Remove exception"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="w-4 h-4">
                            <path fill-rule="evenodd" d="M8.75 1A2.75 2.75 0 0 0 6 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 1 0 .23 1.482l.149-.022.841 10.518A2.75 2.75 0 0 0 7.596 19h4.807a2.75 2.75 0 0 0 2.742-2.53l.841-10.52.149.023a.75.75 0 0 0 .23-1.482A41.03 41.03 0 0 0 14 4.193V3.75A2.75 2.75 0 0 0 11.25 1h-2.5ZM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4ZM8.58 7.72a.75.75 0 0 0-1.5.06l.3 7.5a.75.75 0 1 0 1.5-.06l-.3-7.5Zm4.34.06a.75.75 0 1 0-1.5-.06l-.3 7.5a.75.75 0 1 0 1.5.06l.3-7.5Z" clip-rule="evenodd" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>

        <p v-else-if="!editable" class="text-sm text-gray-400 italic">{{ __('No exceptions defined') }}</p>
    </div>
</template>

<script>
import IntervalInput from './IntervalInput'
import DateInput from './DateInput'
import DataInput from './DataInput'
import { editableProp, exceptionsProp, useTextInputsProp } from '../src/props'

export default {
    components: { IntervalInput, DateInput, DataInput },

    props: {
        ...exceptionsProp,
        ...editableProp,
        ...useTextInputsProp,
    },

    emits: ['updateInterval', 'updateIntervalData', 'removeInterval', 'addInterval', 'removeException', 'addException', 'renameException'],
}
</script>
