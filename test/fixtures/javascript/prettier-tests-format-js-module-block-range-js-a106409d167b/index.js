let moduleBlock = module {  export let y = 1;
};

foo(module { export let foo = "foo"; })
