import IndexField from './components/Nova/IndexField'
import DetailField from './components/Nova/DetailField'
import FormField from './components/Nova/FormField'

Nova.booting((app) => {
    app.component('index-opening-hours-field', IndexField)
    app.component('detail-opening-hours-field', DetailField)
    app.component('form-opening-hours-field', FormField)
})
