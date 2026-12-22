<template>
    <Icon :name="name" :type="variant" />
</template>

<script setup>
// Nova 5's Icon (laravel-nova-ui) takes a Heroicons v2 `name`; the templates use the
// Heroicons v1 names of Nova 4's Icon, mapped here.
import { computed } from "vue";
import { Icon } from "laravel-nova-ui";

const v2Names = {
    archive: "archive-box",
    "dots-vertical": "ellipsis-vertical",
    download: "arrow-down-tray",
    duplicate: "document-duplicate",
    filter: "funnel",
    "folder-add": "folder-plus",
    "folder-remove": "folder-minus",
    "music-note": "musical-note",
    photograph: "photo",
    refresh: "arrow-path",
    upload: "arrow-up-tray",
    x: "x-mark",
};

const props = defineProps({
    type: { type: String, required: true },
    solid: { type: Boolean, default: false },
});

const name = computed(() => v2Names[props.type] || props.type);
const variant = computed(() => (props.solid ? "solid" : "outline"));
</script>
