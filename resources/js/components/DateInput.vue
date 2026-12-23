<template>
    <input
        :type="useTextInputs ? 'text' : 'date'"
        class="form-input form-input-bordered rounded text-sm dark:bg-gray-900"
        :class="{ 'border-red-500': !isValid }"
        v-model="date"
        :min="minDate"
        required
    />
</template>

<script>
import { getTodayDate } from '../src/func'
import { useTextInputsProp } from '../src/props'

export default {
    props: {
        dateProp: String,
        ...useTextInputsProp,
    },

    emits: ['updateDate'],

    data() {
        return { date: this.dateProp }
    },

    computed: {
        isValid() {
            return /[12]\d{3}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])/.test(this.date)
        },
        minDate() {
            return getTodayDate()
        },
    },

    watch: {
        date(value) {
            this.$emit('updateDate', value)
        },
    },
}
</script>
