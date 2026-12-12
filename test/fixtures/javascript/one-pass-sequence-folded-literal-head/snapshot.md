## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] name[14,19] )[19,20] {[21,22] name[24,31] .[31,32] name[32,35] ([35,36] typeof[36,42] name[43,48] ==/!=/===/!==[49,52] string[53,63|54,62]="function" ?[64,65] string[66,76|67,75]="function" :[77,78] name[79,84] )[84,85] ;[85,86] return[88,94] name[95,100] ;[100,101] }[102,103] var[104,107] name[108,112] =[113,114] ([115,116] num[116,117] ,[117,118] {[119,120] name[121,126] :[126,127] name[128,132] }[133,134] .[134,135] name[135,140] )[140,141] ;[141,142] name[143,147] ([147,148] ([148,149] num[149,150] ,[150,151] {[152,153] name[154,159] :[159,160] num[161,162] }[163,164] .[164,165] name[165,170] )[170,171] )[171,172] ;[172,173] name[174,178] ([178,179] ([179,180] num[180,181] ,[181,182] [[183,184] name[184,188] ][188,189] [[189,190] num[190,191] ][191,192] )[192,193] )[193,194] ;[194,195] name[196,203] .[203,204] name[204,207] ([207,208] typeof[208,214] name[215,219] )[219,220] ;[220,221] end=222
```

## parses: tree

```
Program[0,222] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,13] name="show"
    params: Identifier[14,19] name="value"
    body: BlockStatement[21,103]
      body[0]: ExpressionStatement[24,86]
        expression: CallExpression[24,85]
          callee: MemberExpression[24,35]
            object: Identifier[24,31] name="console"
            property: Identifier[32,35] name="log"
          arguments: ConditionalExpression[36,84]
            test: BinaryExpression[36,63] operator="==="
              left: UnaryExpression[36,48] prefix operator="typeof"
                argument: Identifier[43,48] name="value"
              right: Literal[53,63] value="function" raw="\"function\""
            consequent: Literal[66,76] value="function" raw="\"function\""
            alternate: Identifier[79,84] name="value"
      body[1]: ReturnStatement[88,101]
        argument: Identifier[95,100] name="value"
  body[1]: VariableDeclaration[104,142] kind="var"
    declarations: VariableDeclarator[108,141]
      id: Identifier[108,112] name="copy"
      init: SequenceExpression[116,140]
        expressions[0]: Literal[116,117] value=1 raw="1"
        expressions[1]: MemberExpression[119,140]
          object: ObjectExpression[119,134]
            properties: Property[121,132] kind="init"
              key: Identifier[121,126] name="value"
              value: Identifier[128,132] name="show"
          property: Identifier[135,140] name="value"
  body[2]: ExpressionStatement[143,173]
    expression: CallExpression[143,172]
      callee: Identifier[143,147] name="show"
      arguments: SequenceExpression[149,170]
        expressions[0]: Literal[149,150] value=1 raw="1"
        expressions[1]: MemberExpression[152,170]
          object: ObjectExpression[152,164]
            properties: Property[154,162] kind="init"
              key: Identifier[154,159] name="value"
              value: Literal[161,162] value=2 raw="2"
          property: Identifier[165,170] name="value"
  body[3]: ExpressionStatement[174,195]
    expression: CallExpression[174,194]
      callee: Identifier[174,178] name="show"
      arguments: SequenceExpression[180,192]
        expressions[0]: Literal[180,181] value=2 raw="2"
        expressions[1]: MemberExpression[183,192] computed
          object: ArrayExpression[183,189]
            elements: Identifier[184,188] name="copy"
          property: Literal[190,191] value=0 raw="0"
  body[4]: ExpressionStatement[196,221]
    expression: CallExpression[196,220]
      callee: MemberExpression[196,207]
        object: Identifier[196,203] name="console"
        property: Identifier[204,207] name="log"
      arguments: UnaryExpression[208,219] prefix operator="typeof"
        argument: Identifier[215,219] name="copy"
```

## prints {"mode":"beautify"}: code

```
function show(value) {
  console.log(typeof value === "function" ? "function" : value);
  return value;
}
var copy = (1, { value: show }.value);
show((1, { value: 2 }.value));
show((2, [copy][0]));
console.log(typeof copy);
```

## prints {"mode":"minify"}: code

```
function show(value){console.log(typeof value==="function"?"function":value);return value}var copy=(1,{value:show}.value);show((1,{value:2}.value));show((2,[copy][0]));console.log(typeof copy);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function show(value){return console.log("function"==typeof value?"function":value),value}var copy=show;show(2),show(copy),console.log(typeof copy);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function show(value){return console.log("function"==typeof value?"function":value),value}var copy=show;show(2),show(copy),console.log(typeof copy);
```

## prints {"mode":"copy"}: code

```
function show(value) {
	console.log(typeof value === "function" ? "function" : value);
	return value;
}
var copy = (1, { value: show }.value);
show((1, { value: 2 }.value));
show((2, [copy][0]));
console.log(typeof copy);

```
