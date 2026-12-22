<template>
    <DefaultField
        :field="currentField"
        :errors="errors"
        :show-help-text="showHelpText"
        :full-width-content="fullWidthContent"
    >
        <template #field>
            <div class="nova-file-manager space-y-3" :dusk="`${currentField.attribute}-file-manager`">
                <ul v-if="files.length > 0" class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <li v-for="file in files" :key="`${file.disk}:${file.path}`" class="relative">
                        <FieldFile :file="file" />

                        <button
                            v-if="!currentlyIsReadonly"
                            type="button"
                            class="absolute top-1 right-1 inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/90 dark:bg-gray-800/90 text-gray-500 hover:text-red-500 shadow"
                            :aria-label="__('Remove')"
                            :dusk="`${currentField.attribute}-remove-file`"
                            @click.prevent="remove(file)"
                        >
                            <FmIcon type="x" class="w-4 h-4" />
                        </button>
                    </li>
                </ul>

                <div v-if="!currentlyIsReadonly" class="flex items-center gap-3">
                    <Button
                        variant="outline"
                        leading-icon="folder-open"
                        :disabled="limitReached"
                        :dusk="`${currentField.attribute}-open-file-manager`"
                        @click.prevent="modalOpen = true"
                    >
                        {{ buttonLabel }}
                    </Button>

                    <span v-if="currentField.multiple && currentField.limit" class="text-xs text-gray-500">
                        {{ files.length }} / {{ currentField.limit }}
                    </span>
                </div>
            </div>

            <BrowserModal
                v-model:state="modalOpen"
                :multiple="!!currentField.multiple"
                :context="context"
                @confirm-selection="confirm"
            />
        </template>
    </DefaultField>
</template>

<script>
import { DependentFormField, HandlesValidationErrors } from 'laravel-nova'
import { Button } from 'laravel-nova-ui'
import BrowserModal from '../components/BrowserModal.vue'
import FmIcon from '../components/Elements/FmIcon.vue'
import FieldFile from './FieldFile.vue'

export default {
    components: { BrowserModal, Button, FieldFile, FmIcon },

    mixins: [DependentFormField, HandlesValidationErrors],

    data: () => ({
        modalOpen: false,
    }),

    computed: {
        files() {
            return Array.isArray(this.value) ? this.value : []
        },

        // `limit` is 1 for a single-file field.
        limit() {
            return this.currentField.multiple ? this.currentField.limit || null : null
        },

        limitReached() {
            return this.limit !== null && this.files.length >= this.limit
        },

        buttonLabel() {
            if (!this.currentField.multiple && this.files.length > 0) {
                return this.__('Replace file')
            }

            return this.currentField.multiple ? this.__('Choose files') : this.__('Choose file')
        },

        context() {
            return {
                resourceName: this.resourceName || null,
                resourceId: this.resourceId || null,
                attribute: this.currentField.attribute,
                wrapper: this.currentField.wrapper || null,
            }
        },
    },

    methods: {
        setInitialValue() {
            const value = this.currentField.value

            this.value = Array.isArray(value) ? value : []
        },

        // The field's storage callback reads a JSON list of { disk, path }.
        fill(formData) {
            this.fillIfVisible(
                formData,
                this.fieldAttribute,
                JSON.stringify(this.files.map(({ disk, path }) => ({ disk, path }))),
            )
        },

        confirm(selection) {
            const picked = (selection || []).filter((item) => item && item.path)

            if (picked.length === 0) {
                return
            }

            if (!this.currentField.multiple) {
                this.setFiles([picked[0]])

                return
            }

            const files = [...this.files]

            for (const item of picked) {
                if (!files.some((file) => file.disk === item.disk && file.path === item.path)) {
                    files.push(item)
                }
            }

            if (this.limit !== null && files.length > this.limit) {
                Nova.warning(this.__('You can choose up to :limit files.', { limit: this.limit }))
            }

            this.setFiles(this.limit !== null ? files.slice(0, this.limit) : files)
        },

        remove(file) {
            this.setFiles(this.files.filter((item) => !(item.disk === file.disk && item.path === file.path)))
        },

        setFiles(files) {
            this.value = files

            if (this.field) {
                this.emitFieldValueChange(this.fieldAttribute, this.value)
            }
        },
    },
}
</script>
