## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ;[11,12] function[12,20] name[21,22] ([22,23] name[23,24] )[24,25] {[25,26] var[26,29] name[30,31] =[31,32] num[32,33] ;[33,34] return[34,40] name[41,42] ?[42,43] null[43,47] :[47,48] name[48,49] _=[49,51] num[51,52] }[52,53] name[53,60] .[60,61] name[61,64] ([64,65] name[65,69] .[69,70] name[70,79] ([79,80] [[80,81] name[81,82] ([82,83] true[83,87] )[87,88] ==/!=/===/!==[88,91] null[91,95] ,[95,96] name[96,97] ([97,98] false[98,103] )[103,104] ,[104,105] name[105,109] ][109,110] )[110,111] )[111,112] ;[112,113] end=114
```

## parses: tree

```
Program[0,114] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
  body[1]: FunctionDeclaration[12,53]
    id: Identifier[21,22] name="f"
    params: Identifier[23,24] name="a"
    body: BlockStatement[25,53]
      body[0]: VariableDeclaration[26,34] kind="var"
        declarations: VariableDeclarator[30,33]
          id: Identifier[30,31] name="b"
          init: Literal[32,33] value=3 raw="3"
      body[1]: ReturnStatement[34,52]
        argument: ConditionalExpression[41,52]
          test: Identifier[41,42] name="a"
          consequent: Literal[43,47] raw="null"
          alternate: AssignmentExpression[48,52] operator="+="
            left: Identifier[48,49] name="b"
            right: Literal[51,52] value=4 raw="4"
  body[2]: ExpressionStatement[53,113]
    expression: CallExpression[53,112]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments: CallExpression[65,111]
        callee: MemberExpression[65,79]
          object: Identifier[65,69] name="JSON"
          property: Identifier[70,79] name="stringify"
        arguments: ArrayExpression[80,110]
          elements[0]: BinaryExpression[81,95] operator="==="
            left: CallExpression[81,88]
              callee: Identifier[81,82] name="f"
              arguments: Literal[83,87] value=true raw="true"
            right: Literal[91,95] raw="null"
          elements[1]: CallExpression[96,104]
            callee: Identifier[96,97] name="f"
            arguments: Literal[98,103] value=false raw="false"
          elements[2]: Identifier[105,109] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function f(a) {
  var b = 3;
  return a ? null : b += 4;
}
console.log(JSON.stringify([f(true) === null, f(false), seen]));
```

## prints {"mode":"minify"}: code

```
var seen=[];function f(a){var b=3;return a?null:b+=4}console.log(JSON.stringify([f(true)===null,f(false),seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[];function f(a){return a?null:7}console.log(JSON.stringify([f(!0)===null,f(!1),seen]));
```

## prints {"mode":"copy"}: code

```
var seen=[];function f(a){var b=3;return a?null:b+=4}console.log(JSON.stringify([f(true)===null,f(false),seen]));

```
