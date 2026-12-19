## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] return[25,31] regexp[32,41|33,40]=/(?i:a)b/ ==/!=/===/!==[42,45] name[46,51] &&[52,54] void[55,59] num[60,61] ==/!=/===/!==[62,65] name[66,71] ;[71,72] }[73,74] function[75,83] name[84,91] ([91,92] name[92,97] )[97,98] {[99,100] var[102,105] name[106,111] =[112,113] name[114,118] ([118,119] name[119,124] )[124,125] ;[125,126] return[128,134] regexp[135,152|136,151]=/(?<a>x)|(?<a>y)/ ==/!=/===/!==[153,156] name[157,162] &&[163,165] void[166,170] num[171,172] ==/!=/===/!==[173,176] name[177,182] ;[182,183] }[184,185] var[186,189] name[190,195] =[196,197] num[198,199] ;[199,200] function[201,209] name[210,214] ([214,215] name[215,220] )[220,221] {[222,223] name[225,230] ++/--[230,232] ;[232,233] return[235,241] name[242,247] ;[247,248] }[249,250] name[251,258] .[258,259] name[259,262] ([262,263] name[263,268] ([268,269] name[269,273] ([273,274] null[274,278] )[278,279] )[279,280] ,[280,281] name[282,287] ([287,288] name[288,292] ([292,293] name[293,302] )[302,303] )[303,304] ,[304,305] name[306,313] ([313,314] null[314,318] )[318,319] ,[319,320] name[321,326] )[326,327] ;[327,328] end=329
```

## parses: tree

```
Program[0,329] sourceType="module"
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
  body[2]: VariableDeclaration[186,200] kind="var"
    declarations: VariableDeclarator[190,199]
      id: Identifier[190,195] name="count"
      init: Literal[198,199] value=0 raw="0"
  body[3]: FunctionDeclaration[201,250]
    id: Identifier[210,214] name="read"
    params: Identifier[215,220] name="input"
    body: BlockStatement[222,250]
      body[0]: ExpressionStatement[225,233]
        expression: UpdateExpression[225,232] operator="++"
          argument: Identifier[225,230] name="count"
      body[1]: ReturnStatement[235,248]
        argument: Identifier[242,247] name="input"
  body[4]: ExpressionStatement[251,328]
    expression: CallExpression[251,327]
      callee: MemberExpression[251,262]
        object: Identifier[251,258] name="console"
        property: Identifier[259,262] name="log"
      arguments[0]: CallExpression[263,280]
        callee: Identifier[263,268] name="isSet"
        arguments: CallExpression[269,279]
          callee: Identifier[269,273] name="read"
          arguments: Literal[274,278] raw="null"
      arguments[1]: CallExpression[282,304]
        callee: Identifier[282,287] name="isSet"
        arguments: CallExpression[288,303]
          callee: Identifier[288,292] name="read"
          arguments: Identifier[293,302] name="undefined"
      arguments[2]: CallExpression[306,319]
        callee: Identifier[306,313] name="readSet"
        arguments: Literal[314,318] raw="null"
      arguments[3]: Identifier[321,326] name="count"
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
var count = 0;
function read(input) {
  count++;
  return input;
}
console.log(isSet(read(null)), isSet(read(undefined)), readSet(null), count);
```

## prints {"mode":"minify"}: code

```
function isSet(value){return/(?i:a)b/!==value&&void 0!==value}function readSet(input){var value=read(input);return/(?<a>x)|(?<a>y)/!==value&&void 0!==value}var count=0;function read(input){count++;return input}console.log(isSet(read(null)),isSet(read(undefined)),readSet(null),count);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function isSet(value){return value!==/(?i:a)b/&&value!==void 0}function readSet(input){var value=read(input);return value!==/(?<a>x)|(?<a>y)/&&value!==void 0}var count=0;function read(input){return count++,input}console.log(isSet(read(null)),isSet(read(void 0)),readSet(null),count);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":true}}: code

```
function e(e){return e!==/(?i:a)b/&&e!==void 0}var u=0;function n(e){return u++,e}console.log(e(n(null)),e(n(void 0)),function(){var u=n(null);return u!==/(?<a>x)|(?<a>y)/&&u!==void 0}(),u);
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
var count = 0;
function read(input) {
	count++;
	return input;
}
console.log(isSet(read(null)), isSet(read(undefined)), readSet(null), count);

```
