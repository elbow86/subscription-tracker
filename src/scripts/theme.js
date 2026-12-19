(() => {
    const themes = [
        ["paper","Paper & Ink"],
        ["arctic","Arctic Frost"],
        ["garden","Botanical Garden"],
        ["rose","Desert Rose"],
        ["gold","Golden Hour"],
        ["minimal","Graphite"],
        ["ocean","Ocean Depths"],
        ["midnight","Midnight Galaxy"],
        ["tech","Electric Blue"],
        ["ember","Ember"]];
    const storageKey = 'subscription-tracker-theme';
    const root = document.documentElement;
    let savedTheme;

    try {
        savedTheme = localStorage.getItem(storageKey);
    } catch {
        // The picker still works for this page when storage is unavailable.
    }

    root.dataset.theme = themes.some(([id]) => id === savedTheme) ? savedTheme : 'paper';

    document.addEventListener('DOMContentLoaded', () => {
        const picker = document.getElementById('theme-picker');
        const options = picker.querySelector('.theme-options');

        for (const [id, name] of themes) {
            const label = document.createElement('label');
            label.className = 'theme-option';

            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = 'theme';
            radio.value = id;
            radio.checked = root.dataset.theme === id;

            const swatch = document.createElement('span');
            swatch.className = 'theme-swatch';
            swatch.dataset.theme = id;
            swatch.setAttribute('aria-hidden', 'true');

            label.append(radio, swatch, name);
            options.append(label);
        }

        options.addEventListener('change', ({ target }) => {
            root.dataset.theme = target.value;
            try {
                localStorage.setItem(storageKey, target.value);
            } catch {
                // Keep the theme applied for this page.
            }
            document.dispatchEvent(new Event('themechange'));
        });
    });
})();
