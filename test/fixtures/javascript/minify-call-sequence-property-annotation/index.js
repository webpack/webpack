const object = {
            /**@__MANGLE_PROP__*/someprop: "ppppppppp",
            o: 'o',
        }

        "someprop" in object;
        /*@__KEY__*/"someprop" in object;
        object.hasOwnProperty("someprop");
        object.hasOwnProperty(/*@__KEY__*/"someprop");

        console.log(Object.values(object));
