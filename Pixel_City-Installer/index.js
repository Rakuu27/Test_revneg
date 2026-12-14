() => ({
    onLoad() {
        const themeUrl = "https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City.json";
        const alreadyInstalled = Boolean(vendetta.themes.themes[themeUrl]);

        if (alreadyInstalled) {
            vendetta.ui.toasts.showToast("Pixel_City is already installed. Open Themes and select it.");
            return;
        }

        return vendetta.themes.installTheme(themeUrl)
            .then(() => {
                vendetta.ui.toasts.showToast("Pixel_City installed! Open Themes and select Midnight Circuit.");
            })
            .catch(error => {
                vendetta.logger.error("Pixel_City theme installation failed", error);
                vendetta.ui.toasts.showToast("Pixel_City could not install. Check your connection and logs.");
            });
    },
    onUnload() {}
})
