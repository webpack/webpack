## tokenizes: tokens

```
name[9,14] function[15,23] name[24,25] ([25,26] name[26,27] )[27,28] {[29,30] for[43,46] name[47,52] ([53,54] name[54,55] name[56,58] name[59,60] )[60,61] {[62,63] }[63,64] for[77,80] name[81,86] ([87,88] var[88,91] name[92,93] name[94,96] name[97,98] )[98,99] {[100,101] }[101,102] for[115,118] name[119,124] ([125,126] name[126,129] name[130,131] name[132,134] name[135,136] )[136,137] {[138,139] }[139,140] for[153,156] name[157,162] ([163,164] const[164,169] name[170,171] name[172,174] name[175,176] )[176,177] {[178,179] }[179,180] }[189,190] end=195
```

## parses: tree

```
Program[0,195] sourceType="module"
  body: FunctionDeclaration[9,190] async
    id: Identifier[24,25] name="f"
    params: Identifier[26,27] name="x"
    body: BlockStatement[29,190]
      body[0]: ForOfStatement[43,64] await
        left: Identifier[54,55] name="a"
        right: Identifier[59,60] name="x"
        body: BlockStatement[62,64]
      body[1]: ForOfStatement[77,102] await
        left: VariableDeclaration[88,93] kind="var"
          declarations: VariableDeclarator[92,93]
            id: Identifier[92,93] name="b"
        right: Identifier[97,98] name="x"
        body: BlockStatement[100,102]
      body[2]: ForOfStatement[115,140] await
        left: VariableDeclaration[126,131] kind="let"
          declarations: VariableDeclarator[130,131]
            id: Identifier[130,131] name="c"
        right: Identifier[135,136] name="x"
        body: BlockStatement[138,140]
      body[3]: ForOfStatement[153,180] await
        left: VariableDeclaration[164,171] kind="const"
          declarations: VariableDeclarator[170,171]
            id: Identifier[170,171] name="d"
        right: Identifier[175,176] name="x"
        body: BlockStatement[178,180]
```

## prints {"mode":"beautify"}: code

```
async function f(x) {
  for await (a of x) {}
  for await (var b of x) {}
  for await (let c of x) {}
  for await (const d of x) {}
}
```

## prints {"mode":"minify"}: code

```
async function f(x){for await(a of x){}for await(var b of x){}for await(let c of x){}for await(const d of x){}}
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify","sourceType":"script","module":false}: code

```
async function f(f){for await(a of f);for await(var o of f);for await(let o of f);for await(let o of f);}
```

## prints {"mode":"copy"}: code

```

        async function f(x) {
            for await (a of x) {}
            for await (var b of x) {}
            for await (let c of x) {}
            for await (const d of x) {}
        }
    
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
async function f(f){for await(a of f);for await(var o of f);for await(let o of f);for await(let o of f);}
```
