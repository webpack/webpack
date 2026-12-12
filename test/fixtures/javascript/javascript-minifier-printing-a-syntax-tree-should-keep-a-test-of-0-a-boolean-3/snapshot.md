## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] num[23,24] ==/!=/===/!==[24,27] ([27,28] name[28,29] &[29,30] num[30,31] )[31,32] ?[32,33] !/~[33,34] num[34,35] :[35,36] name[36,37] }[37,38] name[38,45] .[45,46] name[46,49] ([49,50] name[50,51] ([51,52] num[52,53] ,[53,54] string[54,57|55,56]="y" )[57,58] ,[58,59] name[59,60] ([60,61] num[61,62] ,[62,63] string[63,66|64,65]="y" )[66,67] )[67,68] end=68
```

## parses: tree

```
Program[0,68] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="x"
    params[1]: Identifier[13,14] name="y"
    body: BlockStatement[15,38]
      body: ReturnStatement[16,37]
        argument: ConditionalExpression[23,37]
          test: BinaryExpression[23,32] operator="!=="
            left: Literal[23,24] value=0 raw="0"
            right: BinaryExpression[28,31] operator="&"
              left: Identifier[28,29] name="x"
              right: Literal[30,31] value=4 raw="4"
          consequent: UnaryExpression[33,35] prefix operator="!"
            argument: Literal[34,35] value=0 raw="0"
          alternate: Identifier[36,37] name="y"
  body[1]: ExpressionStatement[38,68]
    expression: CallExpression[38,68]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments[0]: CallExpression[50,58]
        callee: Identifier[50,51] name="f"
        arguments[0]: Literal[52,53] value=4 raw="4"
        arguments[1]: Literal[54,57] value="y" raw="\"y\""
      arguments[1]: CallExpression[59,67]
        callee: Identifier[59,60] name="f"
        arguments[0]: Literal[61,62] value=0 raw="0"
        arguments[1]: Literal[63,66] value="y" raw="\"y\""
```

## prints {"mode":"beautify"}: code

```
function f(x, y) {
  return 0 !== (x & 4) ? !0 : y;
}
console.log(f(4, "y"), f(0, "y"));
```

## prints {"mode":"minify"}: code

```
function f(x,y){return 0!==(x&4)?!0:y}console.log(f(4,"y"),f(0,"y"));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x,y){return x&4?!0:y}console.log(f(4,"y"),f(0,"y"));
```

## prints {"mode":"copy"}: code

```
function f(x,y){return 0!==(x&4)?!0:y}console.log(f(4,"y"),f(0,"y"))
```
