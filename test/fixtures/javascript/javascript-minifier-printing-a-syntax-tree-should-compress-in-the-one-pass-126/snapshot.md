## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[14,15] if[16,18] ([19,20] !/~[20,21] !/~[21,22] !/~[22,23] name[23,24] )[24,25] name[26,27] ([27,28] )[28,29] ;[29,30] if[31,33] ([34,35] !/~[35,36] !/~[36,37] !/~[37,38] !/~[38,39] name[39,40] )[40,41] name[42,43] ([43,44] )[44,45] ;[45,46] return[47,53] [[54,55] !/~[55,56] !/~[56,57] !/~[57,58] name[58,59] ?[60,61] num[62,63] :[64,65] num[66,67] ,[67,68] !/~[69,70] !/~[70,71] !/~[71,72] name[72,73] ][73,74] }[75,76] end=76
```

## parses: tree

```
Program[0,76] sourceType="module"
  body: FunctionDeclaration[0,76]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="x"
    body: BlockStatement[14,76]
      body[0]: IfStatement[16,30]
        test: UnaryExpression[20,24] prefix operator="!"
          argument: UnaryExpression[21,24] prefix operator="!"
            argument: UnaryExpression[22,24] prefix operator="!"
              argument: Identifier[23,24] name="x"
        consequent: ExpressionStatement[26,30]
          expression: CallExpression[26,29]
            callee: Identifier[26,27] name="g"
      body[1]: IfStatement[31,46]
        test: UnaryExpression[35,40] prefix operator="!"
          argument: UnaryExpression[36,40] prefix operator="!"
            argument: UnaryExpression[37,40] prefix operator="!"
              argument: UnaryExpression[38,40] prefix operator="!"
                argument: Identifier[39,40] name="x"
        consequent: ExpressionStatement[42,46]
          expression: CallExpression[42,45]
            callee: Identifier[42,43] name="h"
      body[2]: ReturnStatement[47,74]
        argument: ArrayExpression[54,74]
          elements[0]: ConditionalExpression[55,67]
            test: UnaryExpression[55,59] prefix operator="!"
              argument: UnaryExpression[56,59] prefix operator="!"
                argument: UnaryExpression[57,59] prefix operator="!"
                  argument: Identifier[58,59] name="x"
            consequent: Literal[62,63] value=1 raw="1"
            alternate: Literal[66,67] value=2 raw="2"
          elements[1]: UnaryExpression[69,73] prefix operator="!"
            argument: UnaryExpression[70,73] prefix operator="!"
              argument: UnaryExpression[71,73] prefix operator="!"
                argument: Identifier[72,73] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(x) {
  if (!!!x) g();
  if (!!!!x) h();
  return [!!!x ? 1 : 2, !!!x];
}
```

## prints {"mode":"minify"}: code

```
function f(x){if(!!!x)g();if(!!!!x)h();return[!!!x?1:2,!!!x]}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(x){return x||g(),x&&h(),[x?2:1,!x]}
```

## prints {"mode":"copy"}: code

```
function f(x) { if (!!!x) g(); if (!!!!x) h(); return [!!!x ? 1 : 2, !!!x] }
```
