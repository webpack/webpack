## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] return[16,22] [[22,23] name[23,24] ==/!=/===/!==[24,26] name[26,27] ?[27,28] !/~[28,29] num[29,30] :[30,31] name[31,32] ,[32,33] !/~[33,34] name[34,35] ?[35,36] !/~[36,37] num[37,38] :[38,39] name[39,40] ,[40,41] name[41,42] </>/<=/>=[42,43] name[43,44] ?[44,45] name[45,46] :[46,47] !/~[47,48] num[48,49] ][49,50] }[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: FunctionDeclaration[0,51]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,51]
      body: ReturnStatement[16,50]
        argument: ArrayExpression[22,50]
          elements[0]: ConditionalExpression[23,32]
            test: BinaryExpression[23,27] operator="=="
              left: Identifier[23,24] name="a"
              right: Identifier[26,27] name="b"
            consequent: UnaryExpression[28,30] prefix operator="!"
              argument: Literal[29,30] value=0 raw="0"
            alternate: Identifier[31,32] name="x"
          elements[1]: ConditionalExpression[33,40]
            test: UnaryExpression[33,35] prefix operator="!"
              argument: Identifier[34,35] name="a"
            consequent: UnaryExpression[36,38] prefix operator="!"
              argument: Literal[37,38] value=0 raw="0"
            alternate: Identifier[39,40] name="x"
          elements[2]: ConditionalExpression[41,49]
            test: BinaryExpression[41,44] operator="<"
              left: Identifier[41,42] name="a"
              right: Identifier[43,44] name="b"
            consequent: Identifier[45,46] name="x"
            alternate: UnaryExpression[47,49] prefix operator="!"
              argument: Literal[48,49] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  return [a == b ? !0 : x, !a ? !0 : x, a < b ? x : !1];
}
```

## prints {"mode":"minify"}: code

```
function f(a,b){return[a==b?!0:x,!a?!0:x,a<b?x:!1]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(a,b){return[a==b||x,!a||x,a<b&&x]}
```

## prints {"mode":"copy"}: code

```
function f(a,b){return[a==b?!0:x,!a?!0:x,a<b?x:!1]}
```
