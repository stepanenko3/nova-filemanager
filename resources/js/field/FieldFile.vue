<template>
    <a
        :href="file.url || undefined"
        target="_blank"
        rel="noopener noreferrer"
        class="group block"
        :class="{ 'pointer-events-none': !file.url }"
        :title="file.path"
        @click.stop
    >
        <div
            class="relative aspect-square flex items-center justify-center overflow-hidden rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 group-hover:opacity-75"
        >
            <img
                v-if="file.type === 'image' && file.url"
                :src="file.url"
                :alt="file.name || file.path"
                class="block w-full h-full object-contain"
                loading="lazy"
            />

            <FmIcon
                v-else
                class="w-10 h-10 text-gray-500"
                :type="missing ? 'exclamation-triangle' : mimeIcons[file.type] || mimeIcons.text"
                :solid="true"
            />
        </div>

        <p class="mt-1 px-1 text-xs truncate text-gray-900 dark:text-gray-200 font-medium">
            {{ file.name || file.path }}
        </p>

        <p v-if="missing" class="px-1 text-xs text-red-500">
            {{ __('File not found') }}
        </p>

        <p v-else-if="file.sizeReadable" class="px-1 text-xs text-gray-500">
            {{ file.sizeReadable }}
        </p>
    </a>
</template>

<script setup>
import { computed } from 'vue'
import FmIcon from '../components/Elements/FmIcon.vue'
import { mimeIcons } from '../helpers/mime-icons'

const props = defineProps({
    file: { type: Object, required: true },
})

// The API returns only { id, disk, path } for a file that is no longer on the disk.
const missing = computed(() => !props.file.name)
</script>
