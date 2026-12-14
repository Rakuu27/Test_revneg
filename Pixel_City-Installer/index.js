() => {
    let unpatch = () => {};
    return {
        async onLoad() {
            const React = vendetta.metro.common.React;
            const ReactNative = vendetta.metro.common.ReactNative;
            const NativeText = ReactNative && ReactNative.Text;

            // Keep all original text colors and typography; add only a restrained neon halo.
            if (React && NativeText && vendetta.patcher && vendetta.patcher.instead) {
                try {
                    unpatch = vendetta.patcher.instead(
                        "createElement",
                        React,
                        function (args, original) {
                            try {
                                const type = args[0];
                                const props = args[1];
                                if (type !== NativeText || !props || typeof props !== "object") {
                                    return original.apply(this, args);
                                }

                                const glow = {
                                    textShadowColor: "rgba(42, 190, 255, 0.78)",
                                    textShadowOffset: { width: 0, height: 0 },
                                    textShadowRadius: 4
                                };
                                const previous = props.style;
                                const style = Array.isArray(previous)
                                    ? previous.concat(glow)
                                    : previous
                                        ? [previous, glow]
                                        : glow;
                                const nextArgs = args.slice();
                                nextArgs[1] = { ...props, style };
                                return original.apply(this, nextArgs);
                            } catch (error) {
                                vendetta.logger.error("Pixel_City glow patch skipped a text element", error);
                                return original.apply(this, args);
                            }
                        }
                    );
                } catch (error) {
                    vendetta.logger.error("Pixel_City could not patch native text glow", error);
                }
            }

            const themeUrl = "https://raw.githubusercontent.com/Rakuu27/Test_revneg/main/Pixel_City.json";
            try {
                await vendetta.themes.fetchTheme(themeUrl, true);
                vendetta.ui.toasts.showToast("Pixel_City enabled: Midnight Circuit + neon text glow.");
            } catch (error) {
                vendetta.logger.error("Pixel_City theme load failed", error);
                vendetta.ui.toasts.showToast("Pixel_City glow is enabled, but the theme could not be loaded.");
            }
        },
        onUnload() {
            try { unpatch(); } catch {}
            unpatch = () => {};
        }
    };
}
