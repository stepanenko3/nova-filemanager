<template>
    <PanelItem :index="index" :field="field">
        <template #value>
            <!-- The tool's Tailwind classes apply inside .nova-file-manager only. -->
            <div v-if="files.length > 0" class="nova-file-manager">
                <ul class="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <li v-for="file in files" :key="`${file.disk}:${file.path}`">
                        <FieldFile :file="file" />
                    </li>
                </ul>
            </div>

            <p v-else>&mdash;</p>
        </template>
    </PanelItem>
</template>

<script setup>
import { computed } from 'vue'
import FieldFile from './FieldFile.vue'

const props = defineProps(['index', 'resource', 'resourceName', 'resourceId', 'field'])

const files = computed(() => (Array.isArray(props.field.value) ? props.field.value : []))
</script>
