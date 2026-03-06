import '@testing-library/jest-dom';

if (typeof global.performance === 'undefined') {
    (global as any).performance = { now: () => Date.now() };
} else if (!global.performance.now) {
    global.performance.now = () => Date.now();
}
