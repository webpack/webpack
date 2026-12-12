## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] if[14,16] ([16,17] num[17,18] ==/!=/===/!==[18,21] ([21,22] name[22,23] &[23,24] num[24,25] )[25,26] )[26,27] return[27,33] !/~[33,34] num[34,35] ;[35,36] return[36,42] !/~[42,43] num[43,44] }[44,45] name[45,52] .[52,53] name[53,56] ([56,57] name[57,58] ([58,59] num[59,60] )[60,61] ,[61,62] name[62,63] ([63,64] num[64,65] )[65,66] )[66,67] end=67
```

## parses: tree

```
Program[0,67] sourceType="module"
  body[0]: FunctionDeclaration[0,45]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[13,45]
      body[0]: IfStatement[14,36]
        test: BinaryExpression[17,26] operator="!=="
          left: Literal[17,18] value=0 raw="0"
          right: BinaryExpression[22,25] operator="&"
            left: Identifier[22,23] name="x"
            right: Literal[24,25] value=4 raw="4"
        consequent: ReturnStatement[27,36]
          argument: UnaryExpression[33,35] prefix operator="!"
            argument: Literal[34,35] value=0 raw="0"
      body[1]: ReturnStatement[36,44]
        argument: UnaryExpression[42,44] prefix operator="!"
          argument: Literal[43,44] value=1 raw="1"
  body[1]: ExpressionStatement[45,67]
    expression: CallExpression[45,67]
      callee: MemberExpression[45,56]
        object: Identifier[45,52] name="console"
        property: Identifier[53,56] name="log"
      arguments[0]: CallExpression[57,61]
        callee: Identifier[57,58] name="f"
        arguments: Literal[59,60] value=4 raw="4"
      arguments[1]: CallExpression[62,66]
        callee: Identifier[62,63] name="f"
        arguments: Literal[64,65] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (0 !== (x & 4)) return !0;
  return !1;
}
console.log(f(4), f(0));
```

## prints {"mode":"minify"}: code

```
function f(x){if(0!==(x&4))return!0;return!1}console.log(f(4),f(0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function f(x){return!!(x&4)}console.log(f(4),f(0));
```

## prints {"mode":"copy"}: code

```
function f(x){if(0!==(x&4))return!0;return!1}console.log(f(4),f(0))
```
