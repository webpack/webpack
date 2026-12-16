class Outer extends P { constructor() {
            use(() => {
                super();
                f() ? this.k = 1 : this.k = 2;
            });
        } }
