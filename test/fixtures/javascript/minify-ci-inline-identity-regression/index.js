
        global.id = x => x

        const foo = ({bar}) => id(bar);

        console.log(foo({bar: 'PASS'}));
    