## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ;[11,12] function[12,20] name[21,22] ([22,23] name[23,24] )[24,25] {[25,26] var[26,29] name[30,31] =[31,32] num[32,33] ;[33,34] if[34,36] ([36,37] name[37,38] ?[38,39] null[39,43] :[43,44] name[44,45] _=[45,47] num[47,48] )[48,49] name[49,53] .[53,54] name[54,58] ([58,59] string[59,65|60,64]="body" )[65,66] ;[66,67] return[67,73] name[74,75] }[75,76] name[76,83] .[83,84] name[84,87] ([87,88] name[88,92] .[92,93] name[93,102] ([102,103] [[103,104] name[104,105] ([105,106] true[106,110] )[110,111] ,[111,112] name[112,113] ([113,114] false[114,119] )[119,120] ,[120,121] name[121,125] ][125,126] )[126,127] )[127,128] ;[128,129] end=130
```

## parses: tree

```
Program[0,130] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
  body[1]: FunctionDeclaration[12,76]
    id: Identifier[21,22] name="f"
    params: Identifier[23,24] name="a"
    body: BlockStatement[25,76]
      body[0]: VariableDeclaration[26,34] kind="var"
        declarations: VariableDeclarator[30,33]
          id: Identifier[30,31] name="b"
          init: Literal[32,33] value=3 raw="3"
      body[1]: IfStatement[34,67]
        test: ConditionalExpression[37,48]
          test: Identifier[37,38] name="a"
          consequent: Literal[39,43] raw="null"
          alternate: AssignmentExpression[44,48] operator="+="
            left: Identifier[44,45] name="b"
            right: Literal[47,48] value=4 raw="4"
        consequent: ExpressionStatement[49,67]
          expression: CallExpression[49,66]
            callee: MemberExpression[49,58]
              object: Identifier[49,53] name="seen"
              property: Identifier[54,58] name="push"
            arguments: Literal[59,65] value="body" raw="\"body\""
      body[2]: ReturnStatement[67,75]
        argument: Identifier[74,75] name="b"
  body[2]: ExpressionStatement[76,129]
    expression: CallExpression[76,128]
      callee: MemberExpression[76,87]
        object: Identifier[76,83] name="console"
        property: Identifier[84,87] name="log"
      arguments: CallExpression[88,127]
        callee: MemberExpression[88,102]
          object: Identifier[88,92] name="JSON"
          property: Identifier[93,102] name="stringify"
        arguments: ArrayExpression[103,126]
          elements[0]: CallExpression[104,111]
            callee: Identifier[104,105] name="f"
            arguments: Literal[106,110] value=true raw="true"
          elements[1]: CallExpression[112,120]
            callee: Identifier[112,113] name="f"
            arguments: Literal[114,119] value=false raw="false"
          elements[2]: Identifier[121,125] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [];
function f(a) {
  var b = 3;
  if (a ? null : b += 4) seen.push("body");
  return b;
}
console.log(JSON.stringify([f(true), f(false), seen]));
```

## prints {"mode":"minify"}: code

```
var seen=[];function f(a){var b=3;if(a?null:b+=4)seen.push("body");return b}console.log(JSON.stringify([f(true),f(false),seen]));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[];function f(a){var b=3;return!a&&(b+=4)&&seen.push(`body`),b}console.log(JSON.stringify([f(!0),f(!1),seen]));
```

## prints {"mode":"copy"}: code

```
var seen=[];function f(a){var b=3;if(a?null:b+=4)seen.push("body");return b}console.log(JSON.stringify([f(true),f(false),seen]));

```
