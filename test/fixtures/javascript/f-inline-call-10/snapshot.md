## tokenizes: tokens

```
!/~[0,1] function[1,9] ([10,11] )[11,12] {[13,14] }[14,15] ([15,16] )[16,17] ;[17,18] name[19,20] =[21,22] !/~[23,24] void[24,28] num[29,30] ;[30,31] name[32,33] =[34,35] !/~[36,37] ([37,38] ([38,39] )[39,40] =>[41,43] {[44,45] }[45,46] )[46,47] ([47,48] )[48,49] ;[49,50] name[51,52] =[53,54] !/~[55,56] void[56,60] name[61,62] ([62,63] )[63,64] ;[64,65] name[66,67] ([67,68] )[68,69] ;[69,70] end=71
```

## parses: tree

```
Program[0,71] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: UnaryExpression[0,17] prefix operator="~"
      argument: CallExpression[1,17]
        callee: FunctionExpression[1,15]
          body: BlockStatement[13,15]
  body[1]: ExpressionStatement[19,31]
    expression: AssignmentExpression[19,30] operator="="
      left: Identifier[19,20] name="y"
      right: UnaryExpression[23,30] prefix operator="~"
        argument: UnaryExpression[24,30] prefix operator="void"
          argument: Literal[29,30] value=0 raw="0"
  body[2]: ExpressionStatement[32,50]
    expression: AssignmentExpression[32,49] operator="="
      left: Identifier[32,33] name="z"
      right: UnaryExpression[36,49] prefix operator="~"
        argument: CallExpression[37,49]
          callee: ArrowFunctionExpression[38,46]
            body: BlockStatement[44,46]
  body[3]: ExpressionStatement[51,65]
    expression: AssignmentExpression[51,64] operator="="
      left: Identifier[51,52] name="w"
      right: UnaryExpression[55,64] prefix operator="~"
        argument: UnaryExpression[56,64] prefix operator="void"
          argument: CallExpression[61,64]
            callee: Identifier[61,62] name="f"
  body[4]: ExpressionStatement[66,70]
    expression: CallExpression[66,69]
      callee: Identifier[66,67] name="x"
```

## prints {"mode":"beautify"}: code

```
~function () {}();
y = ~void 0;
z = ~(() => {})();
w = ~void f();
x();
```

## prints {"mode":"minify"}: code

```
~function(){}();y=~void 0;z=~(()=>{})();w=~void f();x();
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
y=-1,z=-1,w=~void f(),x();
```

## prints {"mode":"copy"}: code

```
~function () {}();
y = ~void 0;
z = ~(() => {})();
w = ~void f();
x();

```
