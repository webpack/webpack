## tokenizes: tokens

```
var[0,3] name[4,10] =[11,12] [[13,14] ][14,15] ;[15,16] var[17,20] name[21,26] =[27,28] {[29,30] name[32,36] ([36,37] name[37,44] )[44,45] {[46,47] name[50,56] .[56,57] name[57,61] ([61,62] string[62,68|63,67]="then" )[68,69] ;[69,70] name[73,80] ([80,81] num[81,82] )[82,83] ;[83,84] }[86,87] }[88,89] ;[89,90] name[91,97] .[97,98] name[98,102] ([102,103] string[103,111|104,110]="before" )[111,112] ;[112,113] var[114,117] name[118,125] =[126,127] {[128,129] name[131,136] name[137,138] ([138,139] name[139,144] )[144,145] {[146,147] name[150,156] .[156,157] name[157,161] ([161,162] string[162,169|163,168]="enter" )[169,170] ;[170,171] return[174,180] name[181,186] name[187,192] ;[192,193] }[195,196] }[197,198] .[198,199] name[199,200] ([200,201] name[201,206] )[206,207] ;[207,208] name[209,215] .[215,216] name[216,220] ([220,221] string[221,228|222,227]="after" )[228,229] ;[229,230] name[231,238] .[238,239] name[239,243] ([243,244] function[244,252] ([253,254] name[254,260] )[260,261] {[262,263] name[265,271] .[271,272] name[272,276] ([276,277] string[277,287|278,286]="resolve:" +/-[288,289] name[290,296] )[296,297] ;[297,298] name[300,307] .[307,308] name[308,311] ([311,312] name[312,318] .[318,319] name[319,323] ([323,324] string[324,327|325,326]="," )[327,328] )[328,329] ;[329,330] }[331,332] )[332,333] ;[333,334] end=335
```

## parses: tree

```
Program[0,335] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="var"
    declarations: VariableDeclarator[4,15]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[13,15]
  body[1]: VariableDeclaration[17,90] kind="var"
    declarations: VariableDeclarator[21,89]
      id: Identifier[21,26] name="value"
      init: ObjectExpression[29,89]
        properties: Property[32,87] method kind="init"
          key: Identifier[32,36] name="then"
          value: FunctionExpression[36,87]
            params: Identifier[37,44] name="resolve"
            body: BlockStatement[46,87]
              body[0]: ExpressionStatement[50,70]
                expression: CallExpression[50,69]
                  callee: MemberExpression[50,61]
                    object: Identifier[50,56] name="events"
                    property: Identifier[57,61] name="push"
                  arguments: Literal[62,68] value="then" raw="\"then\""
              body[1]: ExpressionStatement[73,84]
                expression: CallExpression[73,83]
                  callee: Identifier[73,80] name="resolve"
                  arguments: Literal[81,82] value=7 raw="7"
  body[2]: ExpressionStatement[91,113]
    expression: CallExpression[91,112]
      callee: MemberExpression[91,102]
        object: Identifier[91,97] name="events"
        property: Identifier[98,102] name="push"
      arguments: Literal[103,111] value="before" raw="\"before\""
  body[3]: VariableDeclaration[114,208] kind="var"
    declarations: VariableDeclarator[118,207]
      id: Identifier[118,125] name="promise"
      init: CallExpression[128,207]
        callee: MemberExpression[128,200]
          object: ObjectExpression[128,198]
            properties: Property[131,196] method kind="init"
              key: Identifier[137,138] name="p"
              value: FunctionExpression[138,196] async
                params: Identifier[139,144] name="input"
                body: BlockStatement[146,196]
                  body[0]: ExpressionStatement[150,171]
                    expression: CallExpression[150,170]
                      callee: MemberExpression[150,161]
                        object: Identifier[150,156] name="events"
                        property: Identifier[157,161] name="push"
                      arguments: Literal[162,169] value="enter" raw="\"enter\""
                  body[1]: ReturnStatement[174,193]
                    argument: AwaitExpression[181,192]
                      argument: Identifier[187,192] name="input"
          property: Identifier[199,200] name="p"
        arguments: Identifier[201,206] name="value"
  body[4]: ExpressionStatement[209,230]
    expression: CallExpression[209,229]
      callee: MemberExpression[209,220]
        object: Identifier[209,215] name="events"
        property: Identifier[216,220] name="push"
      arguments: Literal[221,228] value="after" raw="\"after\""
  body[5]: ExpressionStatement[231,334]
    expression: CallExpression[231,333]
      callee: MemberExpression[231,243]
        object: Identifier[231,238] name="promise"
        property: Identifier[239,243] name="then"
      arguments: FunctionExpression[244,332]
        params: Identifier[254,260] name="result"
        body: BlockStatement[262,332]
          body[0]: ExpressionStatement[265,298]
            expression: CallExpression[265,297]
              callee: MemberExpression[265,276]
                object: Identifier[265,271] name="events"
                property: Identifier[272,276] name="push"
              arguments: BinaryExpression[277,296] operator="+"
                left: Literal[277,287] value="resolve:" raw="\"resolve:\""
                right: Identifier[290,296] name="result"
          body[1]: ExpressionStatement[300,330]
            expression: CallExpression[300,329]
              callee: MemberExpression[300,311]
                object: Identifier[300,307] name="console"
                property: Identifier[308,311] name="log"
              arguments: CallExpression[312,328]
                callee: MemberExpression[312,323]
                  object: Identifier[312,318] name="events"
                  property: Identifier[319,323] name="join"
                arguments: Literal[324,327] value="," raw="\",\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
var value = {
  then(resolve) {
    events.push("then");
    resolve(7);
  },
};
events.push("before");
var promise =
  {
    async p(input) {
      events.push("enter");
      return await input;
    },
  }.p(value);
events.push("after");
promise.then(function (result) {
  events.push("resolve:" + result);
  console.log(events.join(","));
});
```

## prints {"mode":"minify"}: code

```
var events=[];var value={then(resolve){events.push("then");resolve(7)}};events.push("before");var promise={async p(input){events.push("enter");return await input}}.p(value);events.push("after");promise.then(function(result){events.push("resolve:"+result);console.log(events.join(","))});
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2020}: code

```
var events=[],value={then(resolve){events.push(`then`),resolve(7)}};events.push(`before`);var promise={async p(input){return events.push(`enter`),await input}}.p(value);events.push(`after`),promise.then(function(result){events.push(`resolve:`+result),console.log(events.join(`,`))});
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020}: code

```
var events=[],value={then(e){events.push(`then`),e(7)}};events.push(`before`);var promise={async p(e){return events.push(`enter`),await e}}.p(value);events.push(`after`),promise.then(function(e){events.push(`resolve:`+e),console.log(events.join(`,`))});
```

## prints {"mode":"copy"}: code

```
var events = [];
var value = {
 then(resolve) {
  events.push("then");
  resolve(7);
 }
};
events.push("before");
var promise = {
 async p(input) {
  events.push("enter");
  return await input;
 }
}.p(value);
events.push("after");
promise.then(function (result) {
 events.push("resolve:" + result);
 console.log(events.join(","));
});

```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var events=[],value={then(resolve){events.push(`then`),resolve(7)}};events.push(`before`);var promise={async p(input){return events.push(`enter`),await input}}.p(value);events.push(`after`),promise.then(function(result){events.push(`resolve:`+result),console.log(events.join(`,`))});
```

## prints {"mode":"minify","compress":{"unsafe_arrows":false,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var events=[],value={then(resolve){events.push(`then`),resolve(7)}};events.push(`before`);var promise={async p(input){return events.push(`enter`),await input}}.p(value);events.push(`after`),promise.then(function(result){events.push(`resolve:`+result),console.log(events.join(`,`))});
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true}}: code

```
var events=[],value={then(resolve){events.push(`then`),resolve(7)}};events.push(`before`);var promise=(async input=>(events.push(`enter`),await input))(value);events.push(`after`),promise.then(result=>{events.push(`resolve:`+result),console.log(events.join(`,`))});
```

## prints {"mode":"minify","compress":{"unsafe_arrows":true,"ecma":2020},"mangle":false,"ecma":2020,"format":{"comments":true,"ecma":2020}}: code

```
var events=[],value={then(resolve){events.push(`then`),resolve(7)}};events.push(`before`);var promise=(async input=>(events.push(`enter`),await input))(value);events.push(`after`),promise.then(result=>{events.push(`resolve:`+result),console.log(events.join(`,`))});
```
