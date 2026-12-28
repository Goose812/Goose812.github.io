import { setTheme, onSystemTheme } from '/apps/shared/theme.js';

setTheme();
onSystemTheme(() => setTheme());
