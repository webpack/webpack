## tokenizes: tokens

```
name[0,5] .[5,6] name[6,15] [[15,16] num[16,17] ][17,18] =[19,20] num[21,22] ;[22,23] function[24,32] name[33,39] ([39,40] name[40,41] )[41,42] {[43,44] return[46,52] [[53,54] num[54,55] ][55,56] .[56,57] name[57,63] ([63,64] name[64,65] )[65,66] .[66,67] name[67,73] ([73,74] num[74,75] )[75,76] ;[76,77] }[78,79] var[80,83] name[84,90] =[91,92] name[93,99] ([99,100] name[100,105] ([105,106] num[106,107] )[107,108] )[108,109] ;[109,110] name[111,118] .[118,119] name[119,122] ([122,123] name[123,129] .[129,130] name[130,139] .[139,140] name[140,154] .[154,155] name[155,159] ([159,160] name[160,166] ,[166,167] num[168,169] )[169,170] ,[170,171] name[172,178] .[178,179] name[179,185] )[185,186] ;[186,187] delete[188,194] name[195,200] .[200,201] name[201,210] [[210,211] num[211,212] ][212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: AssignmentExpression[0,22] operator="="
      left: MemberExpression[0,18] computed
        object: MemberExpression[0,15]
          object: Identifier[0,5] name="Array"
          property: Identifier[6,15] name="prototype"
        property: Literal[16,17] value=1 raw="1"
      right: Literal[21,22] value=7 raw="7"
  body[1]: FunctionDeclaration[24,79]
    id: Identifier[33,39] name="merged"
    params: Identifier[40,41] name="y"
    body: BlockStatement[43,79]
      body: ReturnStatement[46,77]
        argument: CallExpression[53,76]
          callee: MemberExpression[53,73]
            object: CallExpression[53,66]
              callee: MemberExpression[53,63]
                object: ArrayExpression[53,56]
                  elements: Literal[54,55] value=1 raw="1"
                property: Identifier[57,63] name="concat"
              arguments: Identifier[64,65] name="y"
            property: Identifier[67,73] name="concat"
          arguments: Literal[74,75] value=2 raw="2"
  body[2]: VariableDeclaration[80,110] kind="var"
    declarations: VariableDeclarator[84,109]
      id: Identifier[84,90] name="result"
      init: CallExpression[93,109]
        callee: Identifier[93,99] name="merged"
        arguments: CallExpression[100,108]
          callee: Identifier[100,105] name="Array"
          arguments: Literal[106,107] value=1 raw="1"
  body[3]: ExpressionStatement[111,187]
    expression: CallExpression[111,186]
      callee: MemberExpression[111,122]
        object: Identifier[111,118] name="console"
        property: Identifier[119,122] name="log"
      arguments[0]: CallExpression[123,170]
        callee: MemberExpression[123,159]
          object: MemberExpression[123,154]
            object: MemberExpression[123,139]
              object: Identifier[123,129] name="Object"
              property: Identifier[130,139] name="prototype"
            property: Identifier[140,154] name="hasOwnProperty"
          property: Identifier[155,159] name="call"
        arguments[0]: Identifier[160,166] name="result"
        arguments[1]: Literal[168,169] value=1 raw="1"
      arguments[1]: MemberExpression[172,185]
        object: Identifier[172,178] name="result"
        property: Identifier[179,185] name="length"
  body[4]: ExpressionStatement[188,214]
    expression: UnaryExpression[188,213] prefix operator="delete"
      argument: MemberExpression[195,213] computed
        object: MemberExpression[195,210]
          object: Identifier[195,200] name="Array"
          property: Identifier[201,210] name="prototype"
        property: Literal[211,212] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Array.prototype[1] = 7;
function merged(y) {
  return [1].concat(y).concat(2);
}
var result = merged(Array(1));
console.log(Object.prototype.hasOwnProperty.call(result, 1), result.length);
delete Array.prototype[1];
```

## prints {"mode":"minify"}: code

```
Array.prototype[1]=7;function merged(y){return[1].concat(y).concat(2)}var result=merged(Array(1));console.log(Object.prototype.hasOwnProperty.call(result,1),result.length);delete Array.prototype[1];
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
Array.prototype[1]=7;function merged(y){return[1].concat(y).concat(2)}var result=merged([,]);console.log(Object.prototype.hasOwnProperty.call(result,1),result.length),delete Array.prototype[1];
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
Array.prototype[1]=7;function merged(y){return[1].concat(y).concat(2)}var result=merged([,]);console.log(Object.prototype.hasOwnProperty.call(result,1),result.length),delete Array.prototype[1];
```

## prints {"mode":"copy"}: code

```
Array.prototype[1] = 7;
function merged(y) {
	return [1].concat(y).concat(2);
}
var result = merged(Array(1));
console.log(Object.prototype.hasOwnProperty.call(result, 1), result.length);
delete Array.prototype[1];

```
