function debounce<T extends (...args:any[])=>any>(fn:T, duration = 1000) {
    let timeout:number;
    return (args:Parameters<T>) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            fn(...args);
        }, duration)
    }
}

export default debounce