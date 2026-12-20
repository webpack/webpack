## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,21] )[21,22] {[23,24] name[29,36] .[36,37] name[37,40] ([40,41] name[41,47] .[47,48] name[48,49] .[49,50] name[50,51] )[51,52] ;[52,53] }[54,55] function[57,65] name[66,72] ([72,73] name[73,79] )[79,80] {[81,82] name[87,94] .[94,95] name[95,98] ([98,99] name[99,105] .[105,106] name[106,107] .[107,108] name[108,109] )[109,110] ;[110,111] }[112,113] const[115,120] name[121,127] =[128,129] {[130,131] name[132,133] :[133,134] {[135,136] name[137,138] :[138,139] num[140,141] }[142,143] }[144,145] ;[145,146] name[148,153] ([153,154] {[154,155] name[156,157] :[157,158] {[159,160] name[161,162] :[162,163] num[164,165] }[166,167] }[168,169] )[169,170] ;[170,171] name[172,178] ([178,179] {[179,180] name[181,182] :[182,183] {[184,185] name[186,187] :[187,188] num[189,190] }[191,192] }[193,194] )[194,195] ;[195,196] name[197,204] .[204,205] name[205,208] ([208,209] name[209,215] .[215,216] name[216,217] .[217,218] name[218,219] )[219,220] ;[220,221] name[222,229] .[229,230] name[230,233] ([233,234] name[234,240] [[240,241] string[241,244|242,243]="a" ][244,245] .[245,246] name[246,247] )[247,248] ;[248,249] name[250,257] .[257,258] name[258,261] ([261,262] name[262,268] .[268,269] name[269,270] .[270,271] name[271,272] )[272,273] ;[273,274] end=275
```

## parses: tree

```
Program[0,275] sourceType="module"
  body[0]: FunctionDeclaration[0,55]
    id: Identifier[9,14] name="first"
    params: Identifier[15,21] name="CONFIG"
    body: BlockStatement[23,55]
      body: ExpressionStatement[29,53]
        expression: CallExpression[29,52]
          callee: MemberExpression[29,40]
            object: Identifier[29,36] name="console"
            property: Identifier[37,40] name="log"
          arguments: MemberExpression[41,51]
            object: MemberExpression[41,49]
              object: Identifier[41,47] name="CONFIG"
              property: Identifier[48,49] name="a"
            property: Identifier[50,51] name="b"
  body[1]: FunctionDeclaration[57,113]
    id: Identifier[66,72] name="second"
    params: Identifier[73,79] name="CONFIG"
    body: BlockStatement[81,113]
      body: ExpressionStatement[87,111]
        expression: CallExpression[87,110]
          callee: MemberExpression[87,98]
            object: Identifier[87,94] name="console"
            property: Identifier[95,98] name="log"
          arguments: MemberExpression[99,109]
            object: MemberExpression[99,107]
              object: Identifier[99,105] name="CONFIG"
              property: Identifier[106,107] name="a"
            property: Identifier[108,109] name="b"
  body[2]: VariableDeclaration[115,146] kind="const"
    declarations: VariableDeclarator[121,145]
      id: Identifier[121,127] name="CONFIG"
      init: ObjectExpression[130,145]
        properties: Property[132,143] kind="init"
          key: Identifier[132,133] name="a"
          value: ObjectExpression[135,143]
            properties: Property[137,141] kind="init"
              key: Identifier[137,138] name="b"
              value: Literal[140,141] value=4 raw="4"
  body[3]: ExpressionStatement[148,171]
    expression: CallExpression[148,170]
      callee: Identifier[148,153] name="first"
      arguments: ObjectExpression[154,169]
        properties: Property[156,167] kind="init"
          key: Identifier[156,157] name="a"
          value: ObjectExpression[159,167]
            properties: Property[161,165] kind="init"
              key: Identifier[161,162] name="b"
              value: Literal[164,165] value=2 raw="2"
  body[4]: ExpressionStatement[172,196]
    expression: CallExpression[172,195]
      callee: Identifier[172,178] name="second"
      arguments: ObjectExpression[179,194]
        properties: Property[181,192] kind="init"
          key: Identifier[181,182] name="a"
          value: ObjectExpression[184,192]
            properties: Property[186,190] kind="init"
              key: Identifier[186,187] name="b"
              value: Literal[189,190] value=3 raw="3"
  body[5]: ExpressionStatement[197,221]
    expression: CallExpression[197,220]
      callee: MemberExpression[197,208]
        object: Identifier[197,204] name="console"
        property: Identifier[205,208] name="log"
      arguments: MemberExpression[209,219]
        object: MemberExpression[209,217]
          object: Identifier[209,215] name="CONFIG"
          property: Identifier[216,217] name="a"
        property: Identifier[218,219] name="b"
  body[6]: ExpressionStatement[222,249]
    expression: CallExpression[222,248]
      callee: MemberExpression[222,233]
        object: Identifier[222,229] name="console"
        property: Identifier[230,233] name="log"
      arguments: MemberExpression[234,247]
        object: MemberExpression[234,245] computed
          object: Identifier[234,240] name="CONFIG"
          property: Literal[241,244] value="a" raw="\"a\""
        property: Identifier[246,247] name="b"
  body[7]: ExpressionStatement[250,274]
    expression: CallExpression[250,273]
      callee: MemberExpression[250,261]
        object: Identifier[250,257] name="console"
        property: Identifier[258,261] name="log"
      arguments: MemberExpression[262,272]
        object: MemberExpression[262,270]
          object: Identifier[262,268] name="GLOBAL"
          property: Identifier[269,270] name="a"
        property: Identifier[271,272] name="b"
```

## prints {"mode":"beautify"}: code

```
function first(CONFIG) {
  console.log(CONFIG.a.b);
}

function second(CONFIG) {
  console.log(CONFIG.a.b);
}

const CONFIG = { a: { b: 4 } };

first({ a: { b: 2 } });
second({ a: { b: 3 } });
console.log(CONFIG.a.b);
console.log(CONFIG["a"].b);
console.log(GLOBAL.a.b);
```

## prints {"mode":"minify"}: code

```
function first(CONFIG){console.log(CONFIG.a.b)}function second(CONFIG){console.log(CONFIG.a.b)}const CONFIG={a:{b:4}};first({a:{b:2}});second({a:{b:3}});console.log(CONFIG.a.b);console.log(CONFIG["a"].b);console.log(GLOBAL.a.b);
```

## prints {"compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020,"mode":"minify"}: code

```
function first(o){console.log(o.a.b)}function second(o){console.log(o.a.b)}const CONFIG={a:{b:4}};first({a:{b:2}}),second({a:{b:3}}),console.log(CONFIG.a.b),console.log(CONFIG.a.b),console.log(GLOBAL.a.b);
```

## prints {"mode":"copy"}: code

```
function first(CONFIG) {
    console.log(CONFIG.a.b);
}

function second(CONFIG) {
    console.log(CONFIG.a.b);
}

const CONFIG = { a: { b: 4 } };

first({ a: { b: 2 } });
second({ a: { b: 3 } });
console.log(CONFIG.a.b);
console.log(CONFIG["a"].b);
console.log(GLOBAL.a.b);

```
