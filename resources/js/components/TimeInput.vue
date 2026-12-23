<template>
    <input
        :type="useTextInputs ? 'text' : 'time'"
        class="form-input form-input-bordered rounded text-sm w-28 dark:bg-gray-900"
        :class="{ 'border-red-500': !isValid }"
        v-model.lazy="time"
        minlength="5"
        maxlength="5"
        required
    />
</template>

<script>
import { useTextInputsProp } from '../src/props'

export default {
    props: {
        timeProp: String,
        ...useTextInputsProp,
    },

    emits: ['updateTime'],

    data() {
        return { time: this.timeProp }
    },

    computed: {
        isValid() {
            return /([0-1][0-9]|2[0-3]):[0-5][0-9]/.test(this.time)
        },
    },

    watch: {
        time(value) {
            this.$emit('updateTime', value)
        },
    },
}
</script>
