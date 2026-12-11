## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] const[20,25] name[26,31] =[32,33] {[34,35] ...[36,39] ([39,40] null[40,44] &&[45,47] {[48,49] }[49,50] )[50,51] }[52,53] ;[53,54] name[56,63] .[63,64] name[64,67] ([67,68] name[68,73] )[73,74] ;[74,75] }[76,77] function[78,86] name[87,91] ([91,92] name[92,93] )[93,94] {[95,96] const[98,103] name[104,109] =[110,111] {[112,113] ...[114,117] ([117,118] num[118,119] &&[120,122] name[123,124] )[124,125] ,[125,126] name[127,128] :[128,129] num[130,131] }[132,133] ;[133,134] name[136,143] .[143,144] name[144,147] ([147,148] name[148,153] )[153,154] ;[154,155] }[156,157] function[158,166] name[167,174] ([174,175] )[175,176] {[177,178] const[180,185] name[186,191] =[192,193] {[194,195] ...[196,199] void[199,203] num[204,205] }[206,207] ;[207,208] name[210,217] .[217,218] name[218,221] ([221,222] name[222,227] )[227,228] ;[228,229] }[230,231] function[232,240] name[241,245] ([245,246] name[246,247] )[247,248] {[249,250] const[252,257] name[258,263] =[264,265] {[266,267] ...[268,271] ([271,272] name[272,273] &&[274,276] {[277,278] }[278,279] )[279,280] }[281,282] ;[282,283] name[285,292] .[292,293] name[293,296] ([296,297] name[297,302] )[302,303] ;[303,304] }[305,306] name[307,312] ([312,313] )[313,314] ;[314,315] name[316,320] ([320,321] {[321,322] name[323,324] :[324,325] num[326,327] }[328,329] )[329,330] ;[330,331] name[332,339] ([339,340] )[340,341] ;[341,342] name[343,347] ([347,348] {[348,349] name[350,351] :[351,352] num[353,354] }[355,356] )[356,357] ;[357,358] end=359
```

## parses: tree

```
Program[0,359] sourceType="module"
  body[0]: FunctionDeclaration[0,77]
    id: Identifier[9,14] name="empty"
    body: BlockStatement[17,77]
      body[0]: VariableDeclaration[20,54] kind="const"
        declarations: VariableDeclarator[26,53]
          id: Identifier[26,31] name="value"
          init: ObjectExpression[34,53]
            properties: SpreadElement[36,51]
              argument: LogicalExpression[40,50] operator="&&"
                left: Literal[40,44] raw="null"
                right: ObjectExpression[48,50]
      body[1]: ExpressionStatement[56,75]
        expression: CallExpression[56,74]
          callee: MemberExpression[56,67]
            object: Identifier[56,63] name="console"
            property: Identifier[64,67] name="log"
          arguments: Identifier[68,73] name="value"
  body[1]: FunctionDeclaration[78,157]
    id: Identifier[87,91] name="kept"
    params: Identifier[92,93] name="x"
    body: BlockStatement[95,157]
      body[0]: VariableDeclaration[98,134] kind="const"
        declarations: VariableDeclarator[104,133]
          id: Identifier[104,109] name="value"
          init: ObjectExpression[112,133]
            properties[0]: SpreadElement[114,125]
              argument: LogicalExpression[118,124] operator="&&"
                left: Literal[118,119] value=0 raw="0"
                right: Identifier[123,124] name="x"
            properties[1]: Property[127,131] kind="init"
              key: Identifier[127,128] name="a"
              value: Literal[130,131] value=1 raw="1"
      body[1]: ExpressionStatement[136,155]
        expression: CallExpression[136,154]
          callee: MemberExpression[136,147]
            object: Identifier[136,143] name="console"
            property: Identifier[144,147] name="log"
          arguments: Identifier[148,153] name="value"
  body[2]: FunctionDeclaration[158,231]
    id: Identifier[167,174] name="missing"
    body: BlockStatement[177,231]
      body[0]: VariableDeclaration[180,208] kind="const"
        declarations: VariableDeclarator[186,207]
          id: Identifier[186,191] name="value"
          init: ObjectExpression[194,207]
            properties: SpreadElement[196,205]
              argument: UnaryExpression[199,205] prefix operator="void"
                argument: Literal[204,205] value=0 raw="0"
      body[1]: ExpressionStatement[210,229]
        expression: CallExpression[210,228]
          callee: MemberExpression[210,221]
            object: Identifier[210,217] name="console"
            property: Identifier[218,221] name="log"
          arguments: Identifier[222,227] name="value"
  body[3]: FunctionDeclaration[232,306]
    id: Identifier[241,245] name="read"
    params: Identifier[246,247] name="x"
    body: BlockStatement[249,306]
      body[0]: VariableDeclaration[252,283] kind="const"
        declarations: VariableDeclarator[258,282]
          id: Identifier[258,263] name="value"
          init: ObjectExpression[266,282]
            properties: SpreadElement[268,280]
              argument: LogicalExpression[272,279] operator="&&"
                left: Identifier[272,273] name="x"
                right: ObjectExpression[277,279]
      body[1]: ExpressionStatement[285,304]
        expression: CallExpression[285,303]
          callee: MemberExpression[285,296]
            object: Identifier[285,292] name="console"
            property: Identifier[293,296] name="log"
          arguments: Identifier[297,302] name="value"
  body[4]: ExpressionStatement[307,315]
    expression: CallExpression[307,314]
      callee: Identifier[307,312] name="empty"
  body[5]: ExpressionStatement[316,331]
    expression: CallExpression[316,330]
      callee: Identifier[316,320] name="kept"
      arguments: ObjectExpression[321,329]
        properties: Property[323,327] kind="init"
          key: Identifier[323,324] name="b"
          value: Literal[326,327] value=2 raw="2"
  body[6]: ExpressionStatement[332,342]
    expression: CallExpression[332,341]
      callee: Identifier[332,339] name="missing"
  body[7]: ExpressionStatement[343,358]
    expression: CallExpression[343,357]
      callee: Identifier[343,347] name="read"
      arguments: ObjectExpression[348,356]
        properties: Property[350,354] kind="init"
          key: Identifier[350,351] name="b"
          value: Literal[353,354] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function empty() {
  const value = { ...null && {} };
  console.log(value);
}
function kept(x) {
  const value = { ...0 && x, a: 1 };
  console.log(value);
}
function missing() {
  const value = { ...void 0 };
  console.log(value);
}
function read(x) {
  const value = { ...x && {} };
  console.log(value);
}
empty();
kept({ b: 2 });
missing();
read({ b: 2 });
```

## prints {"mode":"minify"}: code

```
function empty(){const value={...null&&{}};console.log(value)}function kept(x){const value={...0&&x,a:1};console.log(value)}function missing(){const value={...void 0};console.log(value)}function read(x){const value={...x&&{}};console.log(value)}empty();kept({b:2});missing();read({b:2});
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function empty(){console.log({})}function kept(x){console.log({a:1})}function missing(){console.log({})}function read(x){let value={...x&&{}};console.log(value)}empty(),kept(),missing(),read({b:2});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function empty(){console.log({})}function kept(o){console.log({a:1})}function missing(){console.log({})}function read(o){let n={...o&&{}};console.log(n)}empty(),kept(),missing(),read({b:2});
```

## prints {"mode":"copy"}: code

```
function empty() {
	const value = { ...(null && {}) };
	console.log(value);
}
function kept(x) {
	const value = { ...(0 && x), a: 1 };
	console.log(value);
}
function missing() {
	const value = { ...void 0 };
	console.log(value);
}
function read(x) {
	const value = { ...(x && {}) };
	console.log(value);
}
empty();
kept({ b: 2 });
missing();
read({ b: 2 });

```
