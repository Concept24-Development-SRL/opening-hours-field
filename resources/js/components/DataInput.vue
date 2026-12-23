<template>
    <div class="mt-2">
        <!-- <label class="block text-xs text-gray-500 dark:text-gray-400 mb-1">{{ __('Closed message') }}</label> -->
        <textarea
            class="form-input form-input-bordered rounded text-sm w-full dark:bg-gray-900 resize-none"
            :placeholder="__('Optional message shown when closed')"
            rows="2"
            v-model="intervalData"
        ></textarea>
    </div>
</template>

<script>
export default {
    props: {
        dataProp: String,
    },

    emits: ['updateIntervalData'],

    data() {
        return { intervalData: this.dataProp }
    },

    watch: {
        intervalData(value) {
            this.$emit('updateIntervalData', value)
        },
    },
}
</script>
