## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] ([20,21] name[21,22] &[22,23] num[23,24] )[24,25] ==/!=/===/!==[25,27] num[27,28] ?[28,29] !/~[29,30] num[30,31] :[31,32] !/~[32,33] num[33,34] }[34,35] name[35,42] .[42,43] name[43,46] ([46,47] name[47,48] ([48,49] num[49,50] )[50,51] ,[51,52] name[52,53] ([53,54] num[54,55] )[55,56] )[56,57] end=57
```

## parses: tree

```
Program[0,57] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,35]
      body: ReturnStatement[14,34]
        argument: ConditionalExpression[20,34]
          test: BinaryExpression[20,28] operator="!="
            left: BinaryExpression[21,24] operator="&"
              left: Identifier[21,22] name="x"
              right: Literal[23,24] value=4 raw="4"
            right: Literal[27,28] value=0 raw="0"
          consequent: UnaryExpression[29,31] prefix operator="!"
            argument: Literal[30,31] value=1 raw="1"
          alternate: UnaryExpression[32,34] prefix operator="!"
            argument: Literal[33,34] value=0 raw="0"
  body[1]: ExpressionStatement[35,57]
    expression: CallExpression[35,57]
      callee: MemberExpression[35,46]
        object: Identifier[35,42] name="console"
        property: Identifier[43,46] name="log"
      arguments[0]: CallExpression[47,51]
        callee: Identifier[47,48] name="f"
        arguments: Literal[49,50] value=4 raw="4"
      arguments[1]: CallExpression[52,56]
        callee: Identifier[52,53] name="f"
        arguments: Literal[54,55] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return (x & 4) != 0 ? !1 : !0;
}
console.log(f(4), f(0));
```

## prints {"mode":"minify"}: code

```
function f(x){return(x&4)!=0?!1:!0}console.log(f(4),f(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){return!(x&4)}console.log(f(4),f(0));
```

## prints {"mode":"copy"}: code

```
function f(x){return(x&4)!=0?!1:!0}console.log(f(4),f(0))
```
