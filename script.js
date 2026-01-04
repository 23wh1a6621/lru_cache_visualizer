let capacity = 0;
let cache = new Map();
let hits = 0;
let misses = 0;

const cacheDiv = document.getElementById("cache");
const statusEl = document.getElementById("status");
const hitsEl = document.getElementById("hits");
const missesEl = document.getElementById("misses");
const capEl = document.getElementById("cap");

function setCapacity() {
    capacity = Number(document.getElementById("capacity").value);
    reset();
    capEl.innerText = capacity;
    statusEl.innerText = "Capacity set";
}

function put() {
    const k = document.getElementById("key").value;
    const v = document.getElementById("value").value;
    if (!k || !v) return;

    if (cache.has(k)) {
        cache.delete(k);
        hits++;
        statusEl.innerText = "HIT: Updated key";
    } else {
        misses++;
        statusEl.innerText = "MISS: New key";
        if (cache.size >= capacity) {
            cache.delete(cache.keys().next().value);
        }
    }

    cache.set(k, v);
    update();
    render(k);
}

function get() {
    const k = document.getElementById("key").value;
    if (!k) return;

    if (cache.has(k)) {
        const v = cache.get(k);
        cache.delete(k);
        cache.set(k, v);
        hits++;
        statusEl.innerText = "HIT: Key accessed";
        render(k);
    } else {
        misses++;
        statusEl.innerText = "MISS: Not found";
        render();
    }
    update();
}

function reset() {
    cache.clear();
    hits = 0;
    misses = 0;
    update();
    render();
}

function update() {
    hitsEl.innerText = hits;
    missesEl.innerText = misses;
}

function render(activeKey = null) {
    cacheDiv.innerHTML = "";
    for (let [k, v] of cache) {
        const node = document.createElement("div");
        node.className = "node" + (k === activeKey ? " active" : "");
        node.innerHTML = `<div>${k}</div><div>${v}</div>`;
        cacheDiv.appendChild(node);
    }
}
