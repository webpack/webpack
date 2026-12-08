const miniDynamics = () => {
    if (true) {
        let url = "api";
        url += "/";
        return new URL(url, "https://example.com").toString();
    }
};
let url = miniDynamics();
console.log(url);
