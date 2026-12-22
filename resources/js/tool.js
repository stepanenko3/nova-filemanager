import { createPinia } from 'pinia'
import '../css/tool.css'
import Tool from './pages/Tool.vue'
import IndexField from './field/IndexField.vue'
import DetailField from './field/DetailField.vue'
import FormField from './field/FormField.vue'

Nova.booting((app, store) => {
    app.use(createPinia())

    Nova.inertia('NovaFileManager', Tool)

    // Nova renders `${view}-${field.component}`; the PHP field's component is `nova-file-manager-field`.
    for (const name of ['nova-file-manager-field', 'file-manager-field']) {
        app.component(`index-${name}`, IndexField)
        app.component(`detail-${name}`, DetailField)
        app.component(`form-${name}`, FormField)
    }
})
