import '../css/app.css'
import '../css/static-pages.css'
import '../css/landing-pages.css'

import { createSSRApp, h } from 'vue'
import { createInertiaApp } from '@inertiajs/vue3'
import createServer from '@inertiajs/vue3/server'
import { renderToString } from 'vue/server-renderer'
import Layout from './Layouts/AppLayout.vue'

const pages = import.meta.glob('./Pages/**/*.vue', { eager: true })

createServer((page) => createInertiaApp({
    page,
    render: renderToString,
    resolve: (name) => {
        const pageModule = pages[`./Pages/${name}.vue`]

        if (!pageModule) {
            throw new Error(`Page not found: ${name}`)
        }

        const pageComponent = pageModule.default

        if (pageComponent.layout === undefined) {
            pageComponent.layout = Layout
        }

        return pageComponent
    },
    setup({ App, props, plugin }) {
        return createSSRApp({ render: () => h(App, props) })
            .use(plugin)
    },
}))
