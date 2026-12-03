// Small console logger. LOG_LEVEL = error | warn | info | debug (default info).
const LEVELS = { error: 0, warn: 1, info: 2, debug: 3 };

// read per call: .env files may be loaded after this module
function enabled(level) {
    const wanted = LEVELS[String(process.env.LOG_LEVEL || 'info').toLowerCase()];
    return LEVELS[level] <= (wanted === undefined ? LEVELS.info : wanted);
}

const logger = {
    get debugEnabled() { return enabled('debug'); },
    error(...args) { if (enabled('error')) console.error(...args); },
    warn(...args) { if (enabled('warn')) console.warn(...args); },
    info(...args) { if (enabled('info')) console.log(...args); },
    debug(...args) { if (enabled('debug')) console.log(...args); }
};

module.exports = logger;
