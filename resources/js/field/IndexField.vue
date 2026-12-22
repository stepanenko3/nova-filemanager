<template>
    <div class="nova-file-manager" :class="`text-${field.textAlign}`">
        <span v-if="files.length > 0" class="inline-flex items-center gap-2" :title="files.map((file) => file.path).join('\n')">
            <img
                v-if="thumbnail"
                :src="thumbnail.url"
                :alt="thumbnail.name"
                class="w-8 h-8 rounded object-cover flex-none"
                loading="lazy"
            />

            <span class="truncate max-w-[12rem]">{{ files[0].name || files[0].path }}</span>

            <span v-if="files.length > 1" class="text-xs text-gray-500">+{{ files.length - 1 }}</span>
        </span>

        <span v-else>&mdash;</span>
    </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps(['resourceName', 'field'])

const files = computed(() => (Array.isArray(props.field.value) ? props.field.value : []))

const thumbnail = computed(() => files.value.find((file) => file.type === 'image' && file.url) || null)
</script>
