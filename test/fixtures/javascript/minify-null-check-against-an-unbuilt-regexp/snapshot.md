## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] return[25,31] regexp[32,41|33,40]=/(?i:a)b/ ==/!=/===/!==[42,45] name[46,51] &&[52,54] void[55,59] num[60,61] ==/!=/===/!==[62,65] name[66,71] ;[71,72] }[73,74] function[75,83] name[84,91] ([91,92] name[92,97] )[97,98] {[99,100] var[102,105] name[106,111] =[112,113] name[114,118] ([118,119] name[119,124] )[124,125] ;[125,126] return[128,134] regexp[135,152|136,151]=/(?<a>x)|(?<a>y)/ ==/!=/===/!==[153,156] name[157,162] &&[163,165] void[166,170] num[171,172] ==/!=/===/!==[173,176] name[177,182] ;[182,183] }[184,185] function[186,194] name[195,203] ([203,204] name[204,209] )[209,210] {[211,212] return[214,220] name[221,226] ==/!=/===/!==[227,229] regexp[230,239|231,238]=/(?i:a)b/ &&[240,242] typeof[243,249] name[250,255] ==/!=/===/!==[256,258] string[259,267|260,266]="object" ;[267,268] }[269,270] var[271,274] name[275,280] =[281,282] num[283,284] ;[284,285] function[286,294] name[295,299] ([299,300] name[300,305] )[305,306] {[307,308] name[310,315] ++/--[315,317] ;[317,318] return[320,326] name[327,332] ;[332,333] }[334,335] name[336,343] .[343,344] name[344,347] ([347,348] name[348,353] ([353,354] name[354,358] ([358,359] null[359,363] )[363,364] )[364,365] ,[365,366] name[367,372] ([372,373] name[373,377] ([377,378] name[378,387] )[387,388] )[388,389] ,[389,390] name[391,398] ([398,399] null[399,403] )[403,404] ,[404,405] name[406,414] ([414,415] name[415,419] ([419,420] null[420,424] )[424,425] )[425,426] ,[426,427] name[428,433] )[433,434] ;[434,435] end=436
```

## parses: tree

```
Program[0,436] sourceType="module"
  body[0]: FunctionDeclaration[0,74]
    id: Identifier[9,14] name="isSet"
    params: Identifier[15,20] name="value"
    body: BlockStatement[22,74]
      body: ReturnStatement[25,72]
        argument: LogicalExpression[32,71] operator="&&"
          left: BinaryExpression[32,51] operator="!=="
            left: Literal[32,41] raw="/(?i:a)b/"
            right: Identifier[46,51] name="value"
          right: BinaryExpression[55,71] operator="!=="
            left: UnaryExpression[55,61] prefix operator="void"
              argument: Literal[60,61] value=0 raw="0"
            right: Identifier[66,71] name="value"
  body[1]: FunctionDeclaration[75,185]
    id: Identifier[84,91] name="readSet"
    params: Identifier[92,97] name="input"
    body: BlockStatement[99,185]
      body[0]: VariableDeclaration[102,126] kind="var"
        declarations: VariableDeclarator[106,125]
          id: Identifier[106,111] name="value"
          init: CallExpression[114,125]
            callee: Identifier[114,118] name="read"
            arguments: Identifier[119,124] name="input"
      body[1]: ReturnStatement[128,183]
        argument: LogicalExpression[135,182] operator="&&"
          left: BinaryExpression[135,162] operator="!=="
            left: Literal[135,152] raw="/(?<a>x)|(?<a>y)/"
            right: Identifier[157,162] name="value"
          right: BinaryExpression[166,182] operator="!=="
            left: UnaryExpression[166,172] prefix operator="void"
              argument: Literal[171,172] value=0 raw="0"
            right: Identifier[177,182] name="value"
  body[2]: FunctionDeclaration[186,270]
    id: Identifier[195,203] name="isObject"
    params: Identifier[204,209] name="value"
    body: BlockStatement[211,270]
      body: ReturnStatement[214,268]
        argument: LogicalExpression[221,267] operator="&&"
          left: BinaryExpression[221,239] operator="!="
            left: Identifier[221,226] name="value"
            right: Literal[230,239] raw="/(?i:a)b/"
          right: BinaryExpression[243,267] operator="=="
            left: UnaryExpression[243,255] prefix operator="typeof"
              argument: Identifier[250,255] name="value"
            right: Literal[259,267] value="object" raw="\"object\""
  body[3]: VariableDeclaration[271,285] kind="var"
    declarations: VariableDeclarator[275,284]
      id: Identifier[275,280] name="count"
      init: Literal[283,284] value=0 raw="0"
  body[4]: FunctionDeclaration[286,335]
    id: Identifier[295,299] name="read"
    params: Identifier[300,305] name="input"
    body: BlockStatement[307,335]
      body[0]: ExpressionStatement[310,318]
        expression: UpdateExpression[310,317] operator="++"
          argument: Identifier[310,315] name="count"
      body[1]: ReturnStatement[320,333]
        argument: Identifier[327,332] name="input"
  body[5]: ExpressionStatement[336,435]
    expression: CallExpression[336,434]
      callee: MemberExpression[336,347]
        object: Identifier[336,343] name="console"
        property: Identifier[344,347] name="log"
      arguments[0]: CallExpression[348,365]
        callee: Identifier[348,353] name="isSet"
        arguments: CallExpression[354,364]
          callee: Identifier[354,358] name="read"
          arguments: Literal[359,363] raw="null"
      arguments[1]: CallExpression[367,389]
        callee: Identifier[367,372] name="isSet"
        arguments: CallExpression[373,388]
          callee: Identifier[373,377] name="read"
          arguments: Identifier[378,387] name="undefined"
      arguments[2]: CallExpression[391,404]
        callee: Identifier[391,398] name="readSet"
        arguments: Literal[399,403] raw="null"
      arguments[3]: CallExpression[406,426]
        callee: Identifier[406,414] name="isObject"
        arguments: CallExpression[415,425]
          callee: Identifier[415,419] name="read"
          arguments: Literal[420,424] raw="null"
      arguments[4]: Identifier[428,433] name="count"
```

## prints {"mode":"beautify"}: code

```
function isSet(value) {
  return /(?i:a)b/ !== value && void 0 !== value;
}
function readSet(input) {
  var value = read(input);
  return /(?<a>x)|(?<a>y)/ !== value && void 0 !== value;
}
function isObject(value) {
  return value != /(?i:a)b/ && typeof value == "object";
}
var count = 0;
function read(input) {
  count++;
  return input;
}
console.log(
  isSet(read(null)),
  isSet(read(undefined)),
  readSet(null),
  isObject(read(null)),
  count
);
```

## prints {"mode":"minify"}: code

```
function isSet(value){return/(?i:a)b/!==value&&void 0!==value}function readSet(input){var value=read(input);return/(?<a>x)|(?<a>y)/!==value&&void 0!==value}function isObject(value){return value!=/(?i:a)b/&&typeof value=="object"}var count=0;function read(input){count++;return input}console.log(isSet(read(null)),isSet(read(undefined)),readSet(null),isObject(read(null)),count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function isSet(value){return value!==/(?i:a)b/&&value!==void 0}function readSet(input){var value=read(input);return value!==/(?<a>x)|(?<a>y)/&&value!==void 0}function isObject(value){return value!=/(?i:a)b/&&"object"==typeof value}var count=0;function read(input){return count++,input}console.log(isSet(read(null)),isSet(read(void 0)),readSet(null),isObject(read(null)),count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){return e!==/(?i:a)b/&&e!==void 0}var u=0;function n(e){return u++,e}console.log(e(n(null)),e(n(void 0)),function(){var u=n(null);return u!==/(?<a>x)|(?<a>y)/&&u!==void 0}(),function(e){return e!=/(?i:a)b/&&"object"==typeof e}(n(null)),u);
```

## prints {"mode":"copy"}: code

```
function isSet(value) {
	return /(?i:a)b/ !== value && void 0 !== value;
}
function readSet(input) {
	var value = read(input);
	return /(?<a>x)|(?<a>y)/ !== value && void 0 !== value;
}
function isObject(value) {
	return value != /(?i:a)b/ && typeof value == "object";
}
var count = 0;
function read(input) {
	count++;
	return input;
}
console.log(isSet(read(null)), isSet(read(undefined)), readSet(null), isObject(read(null)), count);

```
