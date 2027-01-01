## tokenizes: tokens

```
var[0,3] {[4,5] string[6,9|7,8]="a" :[9,10] name[11,12] }[13,14] =[15,16] name[17,18] ;[18,19] ([20,21] {[21,22] string[23,26|24,25]="a" :[26,27] name[28,29] }[30,31] =[32,33] name[34,35] )[35,36] ;[36,37] function[38,46] name[47,48] ([48,49] {[49,50] string[51,54|52,53]="a" :[54,55] name[56,57] }[58,59] )[59,60] {[61,62] }[62,63] var[64,67] [[68,69] {[69,70] string[71,74|72,73]="a" :[74,75] name[76,77] }[78,79] ][79,80] =[81,82] name[83,84] ;[84,85] var[86,89] {[90,91] name[92,93] :[93,94] {[95,96] string[97,100|98,99]="a" :[100,101] name[102,103] }[104,105] }[106,107] =[108,109] name[110,111] ;[111,112] var[113,116] {[117,118] string[119,122|120,121]="a" :[122,123] name[124,125] =[126,127] num[128,129] }[130,131] =[132,133] name[134,135] ;[135,136] function[137,145] name[146,147] ([147,148] [[148,149] {[149,150] string[151,154|152,153]="a" :[154,155] name[156,157] }[158,159] ][159,160] =[161,162] [[163,164] ][164,165] )[165,166] {[167,168] }[168,169] for[170,173] ([174,175] var[175,178] {[179,180] string[181,184|182,183]="a" :[184,185] name[186,187] }[188,189] name[190,192] name[193,194] )[194,195] ;[195,196] ([197,198] function[198,206] ([207,208] {[208,209] string[210,213|211,212]="a" :[213,214] name[215,216] }[217,218] )[218,219] {[220,221] }[221,222] )[222,223] ;[223,224] ([225,226] {[226,227] string[228,231|229,230]="a" :[231,232] name[233,234] }[235,236] )[236,237] =>[238,240] name[241,242] ;[242,243] var[244,247] {[248,249] ...[250,253] name[253,257] }[258,259] =[260,261] name[262,263] ;[263,264] name[265,266] =[267,268] ([269,270] name[270,271] =[272,273] {[274,275] string[276,279|277,278]="b" :[279,280] name[281,282] }[283,284] )[284,285] =>[286,288] name[289,290] ;[290,291] end=291
```

## parses: tree

```
Program[0,291] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations: VariableDeclarator[4,18]
      id: ObjectPattern[4,14]
        properties: Property[6,12] kind="init"
          key: Literal[6,9] value="a" raw="'a'"
          value: Identifier[11,12] name="b"
      init: Identifier[17,18] name="c"
  body[1]: ExpressionStatement[20,37]
    expression: AssignmentExpression[21,35] operator="="
      left: ObjectPattern[21,31]
        properties: Property[23,29] kind="init"
          key: Literal[23,26] value="a" raw="'a'"
          value: Identifier[28,29] name="b"
      right: Identifier[34,35] name="c"
  body[2]: FunctionDeclaration[38,63]
    id: Identifier[47,48] name="f"
    params: ObjectPattern[49,59]
      properties: Property[51,57] kind="init"
        key: Literal[51,54] value="a" raw="'a'"
        value: Identifier[56,57] name="b"
    body: BlockStatement[61,63]
  body[3]: VariableDeclaration[64,85] kind="var"
    declarations: VariableDeclarator[68,84]
      id: ArrayPattern[68,80]
        elements: ObjectPattern[69,79]
          properties: Property[71,77] kind="init"
            key: Literal[71,74] value="a" raw="'a'"
            value: Identifier[76,77] name="b"
      init: Identifier[83,84] name="c"
  body[4]: VariableDeclaration[86,112] kind="var"
    declarations: VariableDeclarator[90,111]
      id: ObjectPattern[90,107]
        properties: Property[92,105] kind="init"
          key: Identifier[92,93] name="x"
          value: ObjectPattern[95,105]
            properties: Property[97,103] kind="init"
              key: Literal[97,100] value="a" raw="'a'"
              value: Identifier[102,103] name="b"
      init: Identifier[110,111] name="c"
  body[5]: VariableDeclaration[113,136] kind="var"
    declarations: VariableDeclarator[117,135]
      id: ObjectPattern[117,131]
        properties: Property[119,129] kind="init"
          key: Literal[119,122] value="a" raw="'a'"
          value: AssignmentPattern[124,129]
            left: Identifier[124,125] name="b"
            right: Literal[128,129] value=1 raw="1"
      init: Identifier[134,135] name="c"
  body[6]: FunctionDeclaration[137,169]
    id: Identifier[146,147] name="g"
    params: AssignmentPattern[148,165]
      left: ArrayPattern[148,160]
        elements: ObjectPattern[149,159]
          properties: Property[151,157] kind="init"
            key: Literal[151,154] value="a" raw="'a'"
            value: Identifier[156,157] name="b"
      right: ArrayExpression[163,165]
    body: BlockStatement[167,169]
  body[7]: ForOfStatement[170,196]
    left: VariableDeclaration[175,189] kind="var"
      declarations: VariableDeclarator[179,189]
        id: ObjectPattern[179,189]
          properties: Property[181,187] kind="init"
            key: Literal[181,184] value="a" raw="'a'"
            value: Identifier[186,187] name="b"
    right: Identifier[193,194] name="c"
    body: EmptyStatement[195,196]
  body[8]: ExpressionStatement[197,224]
    expression: FunctionExpression[198,222]
      params: ObjectPattern[208,218]
        properties: Property[210,216] kind="init"
          key: Literal[210,213] value="a" raw="'a'"
          value: Identifier[215,216] name="b"
      body: BlockStatement[220,222]
  body[9]: ExpressionStatement[225,243]
    expression: ArrowFunctionExpression[225,242] expression
      params: ObjectPattern[226,236]
        properties: Property[228,234] kind="init"
          key: Literal[228,231] value="a" raw="'a'"
          value: Identifier[233,234] name="b"
      body: Identifier[241,242] name="b"
  body[10]: VariableDeclaration[244,264] kind="var"
    declarations: VariableDeclarator[248,263]
      id: ObjectPattern[248,259]
        properties: RestElement[250,257]
          argument: Identifier[253,257] name="rest"
      init: Identifier[262,263] name="c"
  body[11]: ExpressionStatement[265,291]
    expression: AssignmentExpression[265,290] operator="="
      left: Identifier[265,266] name="f"
      right: ArrowFunctionExpression[269,290] expression
        params: AssignmentPattern[270,284]
          left: Identifier[270,271] name="a"
          right: ObjectExpression[274,284]
            properties: Property[276,282] kind="init"
              key: Literal[276,279] value="b" raw="'b'"
              value: Identifier[281,282] name="c"
        body: Identifier[289,290] name="a"
```

## prints {"mode":"beautify"}: code

```
var { a: b } = c;
({ a: b } = c);
function f({ a: b }) {}
var [{ a: b }] = c;
var { x: { a: b } } = c;
var { a: b = 1 } = c;
function g([{ a: b }] = []) {}
for (var { a: b } of c) ;
(function ({ a: b }) {});
({ a: b }) => b;
var { ...rest } = c;
f = (a = { b: c }) => a;
```

## prints {"mode":"minify"}: code

```
var{a:b}=c;({a:b}=c);function f({a:b}){}var[{a:b}]=c;var{x:{a:b}}=c;var{a:b=1}=c;function g([{a:b}]=[]){}for(var{a:b}of c);(function({a:b}){});({a:b})=>b;var{...rest}=c;f=(a={b:c})=>a;
```

## prints {"mode":"minify","mangle":true,"sourceType":"script"}: code

```
var{a:b}=c;({a:b}=c);function f({a:e}){}var[{a:b}]=c,{x:{a:b}}=c,{a:b=1}=c;function g([{a:e}]=[]){}for(var{a:b}of c);var{...rest}=c;f=(e={b:c})=>e;
```

## prints {"mode":"minify","compress":{},"mangle":true,"format":{"comments":"all"},"sourceType":"script"}: code

```
var{a:b}=c;({a:b}=c);function f({a:e}){}var[{a:b}]=c,{x:{a:b}}=c,{a:b=1}=c;function g([{a:e}]=[]){}for(var{a:b}of c);var{...rest}=c;f=(e={b:c})=>e;
```

## prints {"mode":"minify","compress":{},"mangle":false,"ecma":2015,"format":{"comments":"all","quote_style":3,"keep_quoted_props":true,"keep_numbers":true,"ascii_only":true},"sourceType":"script"}: code

```
var{"a":b}=c;({'a':b}=c);function f({"a":b}){}var[{"a":b}]=c,{x:{"a":b}}=c,{"a":b=1}=c;function g([{"a":b}]=[]){}for(var{"a":b}of c);var{...rest}=c;f=(a={'b':c})=>a;
```

## prints {"mode":"minify","mangle":true,"format":{"comments":"all","wrap_iife":true,"wrap_func_args":true,"webkit":true,"semicolons":false,"preserve_annotations":true,"ie8":true,"safari10":true,"preamble":"/* p */"},"sourceType":"script"}: code

```
var{a:b}=c;({a:b}=c)
function f({a:e}){}var[{a:b}]=c,{x:{a:b}}=c,{a:b=1}=c
function g([{a:e}]=[]){}for(var{a:b}of c);var{...rest}=c
f=(e={b:c})=>e

```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/","ecma":2020},"sourceType":"script"}: code

```
var{a:b}=c;({a:b}=c);function f({a:e}){}var[{a:b}]=c,{x:{a:b}}=c,{a:b=1}=c;function g([{a:e}]=[]){}for(var{a:b}of c);var{...rest}=c;f=(e={b:c})=>e;
```

## prints {"mode":"minify","compress":{},"mangle":true,"ecma":2020,"format":{"comments":"/!/"},"sourceType":"script"}: code

```
var{a:b}=c;({a:b}=c);function f({a:e}){}var[{a:b}]=c,{x:{a:b}}=c,{a:b=1}=c;function g([{a:e}]=[]){}for(var{a:b}of c);var{...rest}=c;f=(e={b:c})=>e;
```

## prints {"mode":"copy"}: code

```
var { 'a': b } = c; ({ 'a': b } = c); function f({ 'a': b }) {} var [{ 'a': b }] = c; var { x: { 'a': b } } = c; var { 'a': b = 1 } = c; function g([{ 'a': b }] = []) {} for (var { 'a': b } of c); (function ({ 'a': b }) {}); ({ 'a': b }) => b; var { ...rest } = c; f = (a = { 'b': c }) => a;
```
