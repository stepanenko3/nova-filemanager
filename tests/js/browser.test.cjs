// Loads the built tool (dist/js/tool.js) with real Vue 3 and Pinia, mounts the Inertia page with a
// mocked API and fails on any Vue warning or error, or on an icon name Heroicons v2 does not have.
// Run: npm run build && npm test
const { JSDOM } = require("jsdom");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const assert = require("assert");

const dom = new JSDOM('<!doctype html><head><meta name="csrf-token" content="token"></head><div id="app"></div>', {
    url: "https://nova.test/nova/file-manager",
    pretendToBeVisual: true,
    runScripts: "outside-only",
});
const win = dom.window;
for (const key of ["window", "document", "navigator", "Element", "SVGElement", "HTMLElement", "Node", "localStorage", "getComputedStyle"]) {
    try { global[key] = win[key]; } catch {}
}
global.window = win;
global.requestAnimationFrame = win.requestAnimationFrame.bind(win);
global.cancelAnimationFrame = win.cancelAnimationFrame.bind(win);
const Vue = require("vue/dist/vue.cjs.js");

// Stand-in for Nova 5's LaravelNovaUi.Icon (props: name = Heroicons v2 name, type = outline|solid|mini|micro).
const heroicons = require("@heroicons/vue/24/outline");
const iconProblems = [];
const iconsSeen = new Set();
const LaravelNovaUi = {
    Icon: {
        props: { name: { default: "ellipsis-horizontal" }, type: { default: "outline" } },
        setup(props) {
            const component = props.name.replace(/(^|-)([a-z0-9])/g, (_, __, c) => c.toUpperCase()) + "Icon";
            if (!heroicons[component]) iconProblems.push(`unknown Heroicons v2 icon "${props.name}"`);
            if (!["outline", "solid", "mini", "micro"].includes(props.type)) iconProblems.push(`invalid icon type "${props.type}"`);
            iconsSeen.add(props.name);
            return () => Vue.h("svg", { "data-icon": props.name });
        },
    },
};

const listing = {
    path: "/",
    disk: "public",
    breadcrumbs: [],
    folders: [{ path: "/docs", name: "docs" }],
    files: [
        { id: "1", name: "photo.png", path: "photo.png", disk: "public", url: "/storage/photo.png", size: "1 KB", lastModifiedAt: "today", type: "image", exists: true, meta: { type: "image", width: 1920, height: 1080, aspectRatio: "16:9" } },
        { id: "2", name: "notes.txt", path: "notes.txt", disk: "public", url: "/storage/notes.txt", size: "10 B", lastModifiedAt: "today", type: "text", exists: true, meta: {} },
        { id: "3", name: "bundle.zip", path: "bundle.zip", disk: "public", url: "/storage/bundle.zip", size: "2 KB", lastModifiedAt: "today", type: "archive", exists: true, meta: {} },
    ],
    pagination: { current_page: 1, last_page: 2, from: 1, to: 3, total: 4, links: [
        { url: null, label: "&laquo; Previous", active: false },
        { url: "?page=1", label: "1", active: true },
        { url: "?page=2", label: "2", active: false },
        { url: "?page=2", label: "Next &raquo;", active: false },
    ] },
};
const requests = [];
const json = (data) => { const r = { ok: true, status: 200, json: async () => data }; r.clone = () => r; return r; };
const fetch = async (url, options = {}) => {
    requests.push({ url: String(url), headers: options.headers || {} });
    return String(url).includes("/disks/") ? json(["public", "s3"]) : json(listing);
};

const callbacks = [];
const pages = {};
const errors = [];
const warnings = [];
const Nova = {
    booting: (cb) => callbacks.push(cb),
    inertia: (name, component) => { pages[name] = component; },
    error: (m) => errors.push(m),
    warning: (m) => warnings.push(m),
    success() {},
    config: () => null,
};

// Run the bundle in the page's own window, as Nova does.
// The parts of Nova 5's DependentFormField the field relies on.
const DependentFormField = {
    props: ["field", "resourceName", "resourceId", "showHelpText"],
    data: () => ({ value: "" }),
    computed: {
        currentField() { return this.field; },
        fieldAttribute() { return this.field.attribute; },
        currentlyIsReadonly() { return !!this.field.readonly; },
        fullWidthContent() { return false; },
    },
    created() { this.setInitialValue(); },
    methods: {
        setInitialValue() { this.value = this.field.value ?? ""; },
        fillIfVisible(formData, attribute, value) { formData.append(attribute, value); },
        emitFieldValueChange(attribute, value) { fieldChanges.push([attribute, value]); },
    },
};
const fieldChanges = [];
LaravelNovaUi.Button = { inheritAttrs: false, setup: (_, { slots, attrs }) => () => Vue.h("button", { onClick: attrs.onClick, disabled: attrs.disabled }, slots.default?.()) };
Object.assign(win, { Vue, LaravelNova: { DependentFormField, HandlesValidationErrors: { props: ["errors"] } }, LaravelNovaUi, Nova, fetch });
vm.runInContext(fs.readFileSync(path.join(__dirname, "../../dist/js/tool.js"), "utf8"), dom.getInternalVMContext());
global.Nova = Nova;
win.Nova = Nova;

const settle = async () => { for (let i = 0; i < 15; i++) { await new Promise((r) => setTimeout(r, 0)); await Vue.nextTick(); } };

(async () => {
    const problems = [];
    const app = Vue.createApp({ render: () => Vue.h(pages.NovaFileManager) });
    callbacks.forEach((cb) => cb(app, {}));
    assert.ok(pages.NovaFileManager, "registers the NovaFileManager Inertia page");
    // Nova looks fields up as `${view}-${field.component}`, so the names must follow the PHP field.
    const phpComponent = fs.readFileSync(path.join(__dirname, "../../src/FileManager.php"), "utf8").match(/public \$component = '([^']+)'/)[1];
    for (const view of ["form", "detail", "index"]) {
        assert.ok(app.component(`${view}-${phpComponent}`), `registers ${view}-${phpComponent}`);
    }

    app.component("Heading", { template: "<h1><slot /></h1>" });
    app.component("Loader", { template: "<span class='loader'></span>" });
    app.directive("tooltip", {});
    app.config.globalProperties.__ = (s) => s;
    app.config.warnHandler = (msg) => problems.push(msg);
    app.config.errorHandler = (err) => problems.push(String(err && err.stack));
    const root = win.document.getElementById("app");
    app.mount(root);
    await settle();

    const text = root.textContent.replace(/\s+/g, " ");
    if (process.env.DEBUG) console.log({ text: text.slice(0, 600), requests, errors, problems, icons: [...iconsSeen] });
    for (const name of ["docs", "photo.png", "notes.txt", "bundle.zip"]) assert.ok(text.includes(name), `shows ${name}`);
    assert.ok(requests.some((r) => r.url.startsWith("/nova-vendor/nova-file-manager?") && r.url.includes("disk=public")), "lists the disk");
    assert.ok(requests.every((r) => !r.headers["X-CSRF-TOKEN"] || r.headers["X-CSRF-TOKEN"] === "token"), "sends the CSRF token");
    assert.deepStrictEqual(errors, [], "no Nova.error");

    // Open the details of a file: the modal has its own icons and actions.
    const details = [...root.querySelectorAll("button, a, div")].filter((el) => el.textContent.trim() === "Details");
    assert.ok(details.length > 0, "has a Details action");
    details[details.length - 1].click();
    await settle();
    const page = win.document.body.textContent.replace(/\s+/g, " ");
    assert.match(page, /bundle\.zip/);
    assert.ok(iconsSeen.has("arrow-down-tray") || iconsSeen.has("clipboard"), "detail modal icons: " + [...iconsSeen].join(", "));

    assert.deepStrictEqual([...new Set(iconProblems)], [], "icons");
    for (const icon of ["folder", "arrow-up-tray", "folder-plus", "arrow-path"]) {
        assert.ok(iconsSeen.has(icon), `${icon} icon rendered: ${[...iconsSeen].join(", ")}`);
    }
    assert.deepStrictEqual(problems, [], "no Vue warnings or errors:\n" + problems.join("\n"));

    // The field, as Nova mounts it: `form-${field.component}` with the resource it belongs to.
    const file = (path) => ({ id: path, disk: "public", path, name: path.split("/").pop(), type: "image", url: `/storage/${path}`, sizeReadable: "1 KB" });
    const mountField = async (field, resourceId = null) => {
        const host = win.document.createElement("div");
        win.document.body.appendChild(host);
        const fieldApp = Vue.createApp({ render: () => Vue.h(fieldApp.component(`form-${phpComponent}`), { ref: "field", field, resourceName: "posts", resourceId, errors: {} }) });
        callbacks.forEach((cb) => cb(fieldApp, {}));
        fieldApp.component("DefaultField", { template: "<div><slot name='field' /></div>" });
        fieldApp.component("Loader", { template: "<span></span>" });
        fieldApp.component("Heading", { template: "<h1><slot /></h1>" });
        fieldApp.directive("tooltip", {});
        fieldApp.config.globalProperties.__ = (s) => s;
        fieldApp.config.warnHandler = (msg) => problems.push(msg);
        fieldApp.config.errorHandler = (err) => problems.push(String(err && err.stack));
        const vm = fieldApp.mount(host);
        await settle();
        return { vm: vm.$refs.field, host };
    };
    const filled = (vm) => { const fd = new win.FormData(); vm.fill(fd); return JSON.parse(fd.get(vm.field.attribute)); };

    const single = await mountField({ attribute: "file", component: phpComponent, multiple: false, limit: 1, value: [file("a.png")] }, 7);
    assert.match(single.host.textContent, /a\.png/, "shows the saved file");
    assert.match(single.host.textContent, /Replace file/);
    single.vm.confirm([file("b.png"), file("c.png")]);
    await settle();
    assert.deepStrictEqual(filled(single.vm), [{ disk: "public", path: "b.png" }], "a single field keeps the first picked file, as { disk, path }");
    assert.deepStrictEqual(JSON.parse(JSON.stringify(single.vm.context)), { resourceName: "posts", resourceId: 7, attribute: "file", wrapper: null });

    // Opening the picker lists the field's files: field mode, its resource, attribute and model.
    requests.length = 0;
    single.vm.modalOpen = true;
    await settle();
    assert.ok(requests.some((r) => r.url.startsWith("/nova-vendor/nova-file-manager/disks/posts?") && r.url.includes("fieldMode=1")), "disks in field mode: " + requests.map((r) => r.url).join(", "));
    assert.ok(requests.some((r) => r.url.startsWith("/nova-vendor/nova-file-manager/posts?") && r.url.includes("fieldMode=1") && r.url.includes("attribute=file") && r.url.includes("resourceId=7")), "listing in field mode: " + requests.map((r) => r.url).join(", "));

    const gallery = await mountField({ attribute: "gallery", component: phpComponent, multiple: true, limit: 2, value: null });
    assert.match(gallery.host.textContent, /Choose files/);
    assert.deepStrictEqual(filled(gallery.vm), [], "an empty field sends []");
    gallery.vm.confirm([file("a.png"), file("a.png"), file("b.png"), file("c.png")]);
    await settle();
    assert.deepStrictEqual(filled(gallery.vm).map((f) => f.path), ["a.png", "b.png"], "no duplicates, up to the limit");
    assert.equal(warnings.length, 1, "warns when the limit cuts the selection");
    gallery.vm.remove(file("a.png"));
    await settle();
    assert.deepStrictEqual(filled(gallery.vm).map((f) => f.path), ["b.png"]);
    assert.ok(fieldChanges.some(([attribute]) => attribute === "gallery"), "emits the value change for dependent fields");
    assert.deepStrictEqual(problems, [], "no Vue warnings or errors in the field:\n" + problems.join("\n"));
    console.log("ok - FileManager field: fills { disk, path }, limit, duplicates, field-mode requests");

    console.log(`ok - NovaFileManager page: ${listing.files.length} files, ${iconsSeen.size} icons (${[...iconsSeen].join(", ")}), ${requests.length} requests`);
    process.exit(0);
})().catch((e) => { console.error(e); process.exit(1); });
