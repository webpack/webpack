## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] return[14,20] num[21,22] ==/!=/===/!==[22,25] ([25,26] name[26,27] &[27,28] num[28,29] )[29,30] ?[30,31] !/~[31,32] num[32,33] :[33,34] !/~[34,35] num[35,36] }[36,37] name[37,44] .[44,45] name[45,48] ([48,49] name[49,50] ([50,51] num[51,52] )[52,53] ,[53,54] name[54,55] ([55,56] num[56,57] )[57,58] )[58,59] end=59
```

## parses: tree

```
Program[0,59] sourceType="module"
  body[0]: FunctionDeclaration[0,37]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,37]
      body: ReturnStatement[14,36]
        argument: ConditionalExpression[21,36]
          test: BinaryExpression[21,30] operator="!=="
            left: Literal[21,22] value=0 raw="0"
            right: BinaryExpression[26,29] operator="&"
              left: Identifier[26,27] name="x"
              right: Literal[28,29] value=4 raw="4"
          consequent: UnaryExpression[31,33] prefix operator="!"
            argument: Literal[32,33] value=0 raw="0"
          alternate: UnaryExpression[34,36] prefix operator="!"
            argument: Literal[35,36] value=1 raw="1"
  body[1]: ExpressionStatement[37,59]
    expression: CallExpression[37,59]
      callee: MemberExpression[37,48]
        object: Identifier[37,44] name="console"
        property: Identifier[45,48] name="log"
      arguments[0]: CallExpression[49,53]
        callee: Identifier[49,50] name="f"
        arguments: Literal[51,52] value=4 raw="4"
      arguments[1]: CallExpression[54,58]
        callee: Identifier[54,55] name="f"
        arguments: Literal[56,57] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  return 0 !== (x & 4) ? !0 : !1;
}
console.log(f(4), f(0));
```

## prints {"mode":"minify"}: code

```
function f(x){return 0!==(x&4)?!0:!1}console.log(f(4),f(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){return!!(x&4)}console.log(f(4),f(0));
```

## prints {"mode":"copy"}: code

```
function f(x){return 0!==(x&4)?!0:!1}console.log(f(4),f(0))
```
