// Accessible, accent-insensitive search with aliases, clear button, and custom menu.
function normalizePlaceText(value) {
    return value
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/\u0111/g, "d")
        .replace(/\u0110/g, "D")
        .toLocaleLowerCase("vi")
        .trim();
}

function getPlaceSearchText(name) {
    const aliases = (typeof placeAliases !== "undefined" && placeAliases[name]) ? placeAliases[name] : [];
    const display = typeof getPlaceDisplayName === "function" ? getPlaceDisplayName(name) : name;
    const enName = typeof placeNamesEn !== "undefined" && placeNamesEn[name] ? placeNamesEn[name] : "";
    return [name, display, enName, ...aliases].filter(Boolean).map(normalizePlaceText);
}

function updateSearchClearButtons() {
    document.querySelectorAll(".place-search-wrap").forEach(wrap => {
        const input = wrap.querySelector(".place-search");
        const clearBtn = wrap.querySelector(".place-clear");
        if (input && clearBtn) {
            clearBtn.hidden = !input.value.trim();
        }
    });
}

function bindPlaceSearch(inputId, select) {
    const input = document.getElementById(inputId);
    const wrap = input.parentElement;
    const menu = wrap.querySelector(".place-suggestions");
    const toggle = wrap.querySelector(".place-menu-toggle");
    const clearBtn = wrap.querySelector(".place-clear");
    let activeIndex = -1;
    let currentMatches = [];

    function closeMenu() {
        menu.classList.remove("open");
        input.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-expanded", "false");
        activeIndex = -1;
    }

    function choose(name) {
        select.value = name;
        input.value = typeof getPlaceDisplayName === "function" ? getPlaceDisplayName(name) : name;
        updateSearchClearButtons();
        closeMenu();
        handleSelectChange();
    }

    function renderMenu(showAll = false) {
        const query = showAll ? "" : normalizePlaceText(input.value);
        const locale = typeof currentLang !== "undefined" && currentLang === "en" ? "en" : "vi";
        const labelOf = name => typeof getPlaceDisplayName === "function" ? getPlaceDisplayName(name) : name;
        currentMatches = Object.keys(places)
            .filter(name => {
                if (!query) return true;
                return getPlaceSearchText(name).some(text => text.includes(query));
            })
            .sort((a, b) => {
                const aLabel = labelOf(a);
                const bLabel = labelOf(b);
                if (!query) return aLabel.localeCompare(bLabel, locale);
                const aNorm = normalizePlaceText(aLabel);
                const bNorm = normalizePlaceText(bLabel);
                const aStarts = aNorm.startsWith(query);
                const bStarts = bNorm.startsWith(query);
                const aNameMatch = aNorm.includes(query);
                const bNameMatch = bNorm.includes(query);
                return (
                    Number(bStarts) - Number(aStarts) ||
                    Number(bNameMatch) - Number(aNameMatch) ||
                    aLabel.localeCompare(bLabel, locale)
                );
            });
        if (query) currentMatches = currentMatches.slice(0, 8);
        menu.replaceChildren();
        if (!currentMatches.length) {
            const empty = document.createElement("div");
            empty.className = "place-suggestion-empty";
            empty.textContent = locale === "en" ? "No places found" : "Không tìm thấy địa điểm";
            menu.appendChild(empty);
        } else {
            currentMatches.forEach(name => {
                const option = document.createElement("button");
                option.type = "button";
                option.className = "place-suggestion";
                option.setAttribute("role", "option");
                option.setAttribute("aria-selected", "false");
                option.textContent = labelOf(name);
                option.addEventListener("mousedown", event => event.preventDefault());
                option.addEventListener("click", () => choose(name));
                menu.appendChild(option);
            });
        }
        menu.classList.add("open");
        input.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-expanded", "true");
        activeIndex = -1;
    }

    if (clearBtn) {
        clearBtn.addEventListener("pointerdown", event => event.preventDefault());
        clearBtn.addEventListener("click", () => {
            input.value = "";
            select.value = "";
            updateSearchClearButtons();
            handleSelectChange();
            input.focus();
            renderMenu(true);
        });
    }

    toggle.addEventListener("pointerdown", event => event.preventDefault());
    toggle.addEventListener("click", () => {
        if (menu.classList.contains("open")) closeMenu();
        else { input.focus(); renderMenu(true); }
    });
    input.addEventListener("focus", () => renderMenu(false));
    input.addEventListener("input", () => {
        updateSearchClearButtons();
        const query = normalizePlaceText(input.value);
        if (!query) {
            select.value = "";
            handleSelectChange();
        }
        renderMenu(false);
        const matchExact = value => {
            const norm = normalizePlaceText(value);
            return Object.keys(places).find(name => {
                const display = typeof getPlaceDisplayName === "function" ? getPlaceDisplayName(name) : name;
                return normalizePlaceText(name) === norm || normalizePlaceText(display) === norm;
            });
        };
        const exact = matchExact(input.value);
        if (exact) {
            select.value = exact;
            handleSelectChange();
        }
    });
    input.addEventListener("keydown", event => {
        if (event.key === "Escape") { closeMenu(); return; }
        if (!menu.classList.contains("open")) return;
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const options = [...menu.querySelectorAll(".place-suggestion")];
            if (!options.length) return;
            activeIndex = (activeIndex + (event.key === "ArrowDown" ? 1 : -1) + options.length) % options.length;
            options.forEach((option, index) => {
                option.classList.toggle("active", index === activeIndex);
                option.setAttribute("aria-selected", String(index === activeIndex));
            });
        } else if (event.key === "Enter" && currentMatches.length) {
            event.preventDefault();
            choose(currentMatches[Math.max(activeIndex, 0)]);
        }
    });
    input.addEventListener("blur", () => window.setTimeout(closeMenu, 120));
    input.addEventListener("change", () => {
        const norm = normalizePlaceText(input.value);
        const value = Object.keys(places).find(name => {
            const display = typeof getPlaceDisplayName === "function" ? getPlaceDisplayName(name) : name;
            return normalizePlaceText(name) === norm || normalizePlaceText(display) === norm;
        });
        if (value) choose(value);
    });
    updateSearchClearButtons();
}
