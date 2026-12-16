## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] function[14,22] name[23,27] ([27,28] name[28,29] )[29,30] {[30,31] name[31,37] .[37,38] name[38,42] ([42,43] name[43,44] )[44,45] ;[45,46] return[46,52] name[53,60] .[60,61] name[61,68] ([68,69] name[69,70] )[70,71] }[71,72] var[72,75] name[76,77] =[77,78] {[78,79] name[79,84] name[85,86] ([86,87] )[87,88] {[88,89] return[89,95] name[96,101] name[102,106] ([106,107] num[107,108] )[108,109] }[109,110] ,[110,111] name[111,115] :[115,116] name[116,121] function[122,130] ([130,131] )[131,132] {[132,133] return[133,139] name[140,145] name[146,150] ([150,151] num[151,152] )[152,153] }[153,154] }[154,155] ;[155,156] var[156,159] name[160,161] =[161,162] name[162,163] .[163,164] name[164,165] ([165,166] )[166,167] ,[167,168] name[168,169] =[169,170] name[170,171] .[171,172] name[172,176] ([176,177] )[177,178] ;[178,179] name[179,185] .[185,186] name[186,190] ([190,191] string[191,199|192,198]="called" )[199,200] ;[200,201] name[201,208] .[208,209] name[209,212] ([212,213] [[213,214] name[214,215] ,[215,216] name[216,217] ][217,218] )[218,219] .[219,220] name[220,224] ([224,225] function[225,233] ([233,234] name[234,235] )[235,236] {[236,237] name[237,244] .[244,245] name[245,248] ([248,249] name[249,255] .[255,256] name[256,260] ([260,261] string[261,264|262,263]="," )[264,265] ,[265,266] name[266,267] .[267,268] name[268,272] ([272,273] string[273,276|274,275]="," )[276,277] )[277,278] }[278,279] )[279,280] end=281
```

## parses: tree

```
Program[0,281] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: FunctionDeclaration[14,72]
    id: Identifier[23,27] name="step"
    params: Identifier[28,29] name="n"
    body: BlockStatement[30,72]
      body[0]: ExpressionStatement[31,46]
        expression: CallExpression[31,45]
          callee: MemberExpression[31,42]
            object: Identifier[31,37] name="events"
            property: Identifier[38,42] name="push"
          arguments: Identifier[43,44] name="n"
      body[1]: ReturnStatement[46,71]
        argument: CallExpression[53,71]
          callee: MemberExpression[53,68]
            object: Identifier[53,60] name="Promise"
            property: Identifier[61,68] name="resolve"
          arguments: Identifier[69,70] name="n"
  body[2]: VariableDeclaration[72,156] kind="var"
    declarations: VariableDeclarator[76,155]
      id: Identifier[76,77] name="o"
      init: ObjectExpression[78,155]
        properties[0]: Property[79,110] method kind="init"
          key: Identifier[85,86] name="a"
          value: FunctionExpression[86,110] async
            body: BlockStatement[88,110]
              body: ReturnStatement[89,109]
                argument: AwaitExpression[96,109]
                  argument: CallExpression[102,109]
                    callee: Identifier[102,106] name="step"
                    arguments: Literal[107,108] value=1 raw="1"
        properties[1]: Property[111,154] kind="init"
          key: Identifier[111,115] name="anon"
          value: FunctionExpression[116,154] async
            body: BlockStatement[132,154]
              body: ReturnStatement[133,153]
                argument: AwaitExpression[140,153]
                  argument: CallExpression[146,153]
                    callee: Identifier[146,150] name="step"
                    arguments: Literal[151,152] value=2 raw="2"
  body[3]: VariableDeclaration[156,179] kind="var"
    declarations[0]: VariableDeclarator[160,167]
      id: Identifier[160,161] name="a"
      init: CallExpression[162,167]
        callee: MemberExpression[162,165]
          object: Identifier[162,163] name="o"
          property: Identifier[164,165] name="a"
    declarations[1]: VariableDeclarator[168,178]
      id: Identifier[168,169] name="b"
      init: CallExpression[170,178]
        callee: MemberExpression[170,176]
          object: Identifier[170,171] name="o"
          property: Identifier[172,176] name="anon"
  body[4]: ExpressionStatement[179,201]
    expression: CallExpression[179,200]
      callee: MemberExpression[179,190]
        object: Identifier[179,185] name="events"
        property: Identifier[186,190] name="push"
      arguments: Literal[191,199] value="called" raw="\"called\""
  body[5]: ExpressionStatement[201,280]
    expression: CallExpression[201,280]
      callee: MemberExpression[201,224]
        object: CallExpression[201,219]
          callee: MemberExpression[201,212]
            object: Identifier[201,208] name="Promise"
            property: Identifier[209,212] name="all"
          arguments: ArrayExpression[213,218]
            elements[0]: Identifier[214,215] name="a"
            elements[1]: Identifier[216,217] name="b"
        property: Identifier[220,224] name="then"
      arguments: FunctionExpression[225,279]
        params: Identifier[234,235] name="v"
        body: BlockStatement[236,279]
          body: ExpressionStatement[237,278]
            expression: CallExpression[237,278]
              callee: MemberExpression[237,248]
                object: Identifier[237,244] name="console"
                property: Identifier[245,248] name="log"
              arguments[0]: CallExpression[249,265]
                callee: MemberExpression[249,260]
                  object: Identifier[249,255] name="events"
                  property: Identifier[256,260] name="join"
                arguments: Literal[261,264] value="," raw="\",\""
              arguments[1]: CallExpression[266,277]
                callee: MemberExpression[266,272]
                  object: Identifier[266,267] name="v"
                  property: Identifier[268,272] name="join"
                arguments: Literal[273,276] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
function step(n) {
  events.push(n);
  return Promise.resolve(n);
}
var o =
  {
    async a() {
      return await step(1);
    },
    anon: async function() {
      return await step(2);
    }
  };
var a = o.a(), b = o.anon();
events.push("called");
Promise.all([a, b]).then(
  function(v) {
    console.log(events.join(","), v.join(","));
  }
);
```

## prints {"mode":"minify"}: code

```
var events=[];function step(n){events.push(n);return Promise.resolve(n)}var o={async a(){return await step(1)},anon:async function(){return await step(2)}};var a=o.a(),b=o.anon();events.push("called");Promise.all([a,b]).then(function(v){console.log(events.join(","),v.join(","))});
```

## prints {"mode":"minify","module":false,"ecma":2017,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true,"arrows":true,"evaluate":true}}: code

```
var events=[];function step(n){events.push(n);return Promise.resolve(n)}var o={a:async()=>await step(1),anon:async()=>await step(2)},a=o.a(),b=o.anon();events.push(`called`);Promise.all([a,b]).then(v=>{console.log(events.join(`,`),v.join(`,`))});
```

## prints {"mode":"copy"}: code

```
var events=[];function step(n){events.push(n);return Promise.resolve(n)}var o={async a(){return await step(1)},anon:async function(){return await step(2)}};var a=o.a(),b=o.anon();events.push("called");Promise.all([a,b]).then(function(v){console.log(events.join(","),v.join(","))})

```
