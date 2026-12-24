## tokenizes: tokens

```
name[9,14] function[15,23] name[24,27] ([27,28] name[28,29] )[29,30] {[31,32] for[45,48] name[49,54] ([55,56] name[56,57] name[58,60] name[61,62] )[62,63] {[64,65] }[65,66] for[79,82] name[83,88] ([89,90] var[90,93] name[94,95] name[96,98] name[99,100] )[100,101] {[102,103] }[103,104] for[117,120] name[121,126] ([127,128] name[128,131] name[132,133] name[134,136] name[137,138] )[138,139] {[140,141] }[141,142] for[155,158] name[159,164] ([165,166] const[166,171] name[172,173] name[174,176] name[177,178] )[178,179] {[180,181] }[181,182] }[191,192] const[201,206] name[207,210] =[211,212] name[213,218] name[219,220] =>[221,223] {[224,225] for[238,241] name[242,247] ([248,249] name[249,250] name[251,253] name[254,255] )[255,256] {[257,258] }[258,259] for[272,275] name[276,281] ([282,283] var[283,286] name[287,288] name[289,291] name[292,293] )[293,294] {[295,296] }[296,297] for[310,313] name[314,319] ([320,321] name[321,324] name[325,326] name[327,329] name[330,331] )[331,332] {[333,334] }[334,335] for[348,351] name[352,357] ([358,359] const[359,364] name[365,366] name[367,369] name[370,371] )[371,372] {[373,374] }[374,375] }[384,385] end=390
```

## parses: tree

```
Program[0,390] sourceType="module"
  body[0]: FunctionDeclaration[9,192] async
    id: Identifier[24,27] name="foo"
    params: Identifier[28,29] name="x"
    body: BlockStatement[31,192]
      body[0]: ForOfStatement[45,66] await
        left: Identifier[56,57] name="a"
        right: Identifier[61,62] name="x"
        body: BlockStatement[64,66]
      body[1]: ForOfStatement[79,104] await
        left: VariableDeclaration[90,95] kind="var"
          declarations: VariableDeclarator[94,95]
            id: Identifier[94,95] name="b"
        right: Identifier[99,100] name="x"
        body: BlockStatement[102,104]
      body[2]: ForOfStatement[117,142] await
        left: VariableDeclaration[128,133] kind="let"
          declarations: VariableDeclarator[132,133]
            id: Identifier[132,133] name="c"
        right: Identifier[137,138] name="x"
        body: BlockStatement[140,142]
      body[3]: ForOfStatement[155,182] await
        left: VariableDeclaration[166,173] kind="const"
          declarations: VariableDeclarator[172,173]
            id: Identifier[172,173] name="d"
        right: Identifier[177,178] name="x"
        body: BlockStatement[180,182]
  body[1]: VariableDeclaration[201,385] kind="const"
    declarations: VariableDeclarator[207,385]
      id: Identifier[207,210] name="bar"
      init: ArrowFunctionExpression[213,385] async
        params: Identifier[219,220] name="x"
        body: BlockStatement[224,385]
          body[0]: ForOfStatement[238,259] await
            left: Identifier[249,250] name="a"
            right: Identifier[254,255] name="x"
            body: BlockStatement[257,259]
          body[1]: ForOfStatement[272,297] await
            left: VariableDeclaration[283,288] kind="var"
              declarations: VariableDeclarator[287,288]
                id: Identifier[287,288] name="b"
            right: Identifier[292,293] name="x"
            body: BlockStatement[295,297]
          body[2]: ForOfStatement[310,335] await
            left: VariableDeclaration[321,326] kind="let"
              declarations: VariableDeclarator[325,326]
                id: Identifier[325,326] name="c"
            right: Identifier[330,331] name="x"
            body: BlockStatement[333,335]
          body[3]: ForOfStatement[348,375] await
            left: VariableDeclaration[359,366] kind="const"
              declarations: VariableDeclarator[365,366]
                id: Identifier[365,366] name="d"
            right: Identifier[370,371] name="x"
            body: BlockStatement[373,375]
```

## prints {"mode":"beautify"}: code

```
async function foo(x) {
  for await (a of x) {}
  for await (var b of x) {}
  for await (let c of x) {}
  for await (const d of x) {}
}
const bar = async (x) => {
  for await (a of x) {}
  for await (var b of x) {}
  for await (let c of x) {}
  for await (const d of x) {}
};
```

## prints {"mode":"minify"}: code

```
async function foo(x){for await(a of x){}for await(var b of x){}for await(let c of x){}for await(const d of x){}}const bar=async x=>{for await(a of x){}for await(var b of x){}for await(let c of x){}for await(const d of x){}};
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify","sourceType":"script","module":false}: code

```
async function foo(o){for await(a of o);for await(var f of o);for await(let f of o);for await(let f of o);}const bar=async o=>{for await(a of o);for await(var f of o);for await(let f of o);for await(let f of o);};
```

## prints {"mode":"copy"}: code

```

        async function foo(x) {
            for await (a of x) {}
            for await (var b of x) {}
            for await (let c of x) {}
            for await (const d of x) {}
        }
        const bar = async x => {
            for await (a of x) {}
            for await (var b of x) {}
            for await (let c of x) {}
            for await (const d of x) {}
        }
    
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
async function foo(o){for await(a of o);for await(var f of o);for await(let f of o);for await(let f of o);}const bar=async o=>{for await(a of o);for await(var f of o);for await(let f of o);for await(let f of o);};
```
