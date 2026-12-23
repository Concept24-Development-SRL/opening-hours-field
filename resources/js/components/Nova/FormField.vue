<template>
    <DefaultField
        :field="field"
        :errors="errors"
        :show-help-text="showHelpText"
        :full-width-content="true"
    >
        <template #field>
            <week-table
                :week="normalizedWeek"
                :editable="true"
                :use-text-inputs="field.useTextInputs"
                @updateInterval="updateInterval"
                @updateIntervalData="updateIntervalData"
                @addInterval="addInterval"
                @removeInterval="removeInterval"
                @removeAllIntervals="removeAllIntervals"
            />
            <exceptions-table
                v-if="field.allowExceptions"
                :exceptions="normalizedExceptions"
                :editable="true"
                :use-text-inputs="field.useTextInputs"
                @updateInterval="updateInterval"
                @updateIntervalData="updateIntervalData"
                @addInterval="addInterval"
                @removeInterval="removeInterval"
                @addException="addException"
                @removeException="removeException"
                @renameException="renameException"
            />
        </template>
    </DefaultField>
</template>

<script>
import { FormField, HandlesValidationErrors } from 'laravel-nova'
import WeekTable from './../WeekTable'
import ExceptionsTable from './../ExceptionsTable'
import { ExceptionsMixin, WeekMixin } from '../../src/mixins'
import { getRandomDate, getRandomTimeInterval } from '../../src/func'

export default {
    components: { WeekTable, ExceptionsTable },

    mixins: [FormField, HandlesValidationErrors, WeekMixin, ExceptionsMixin],

    props: ['resourceName', 'resourceId', 'field'],

    methods: {
        fill(formData) {
            formData.set(
                this.field.attribute,
                JSON.stringify({
                    ...this.week,
                    exceptions: this.exceptions,
                })
            )
        },

        updateInterval(weekOrExceptions, dayOrDate, index, value) {
            this[weekOrExceptions][dayOrDate]['hours'][index] = value
        },

        updateIntervalData(weekOrExceptions, dayOrDate, index, value) {
            this[weekOrExceptions][dayOrDate]['data'] = value
        },

        removeInterval(weekOrExceptions, dayOrDate, index) {
            this[weekOrExceptions][dayOrDate]['hours'].splice(index, 1)
        },

        addInterval(weekOrExceptions, dayOrDate) {
            this[weekOrExceptions][dayOrDate]['hours'].push(getRandomTimeInterval())
        },

        removeAllIntervals(weekOrExceptions, dayOrDate) {
            this[weekOrExceptions][dayOrDate]['hours'] = []
        },

        addException() {
            const date = getRandomDate()
            this.exceptions[date] = { hours: [getRandomTimeInterval()], data: '' }
        },

        removeException(date) {
            delete this.exceptions[date]
        },

        renameException(oldDate, newDate) {
            const exception = this.exceptions[oldDate]
            delete this.exceptions[oldDate]
            this.exceptions[newDate] = exception
        },
    },
}
</script>
