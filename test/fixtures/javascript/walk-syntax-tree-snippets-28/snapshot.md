## tokenizes: tokens

```
if[0,2] ([3,4] true[4,8] )[8,9] name[10,12] ([12,13] num[13,14] )[14,15] ;[15,16] else[17,21] name[22,24] ([24,25] num[25,26] )[26,27] ;[27,28] if[29,31] ([32,33] false[33,38] )[38,39] name[40,42] ([42,43] num[43,44] )[44,45] ;[45,46] else[47,51] name[52,54] ([54,55] num[55,56] )[56,57] ;[57,58] name[59,61] ([61,62] num[62,63] ?[64,65] name[66,67] :[68,69] name[70,71] ,[71,72] num[73,74] ||[75,77] name[78,79] ,[79,80] num[81,82] &&[83,85] name[86,87] )[87,88] ;[88,89] end=89
```

## parses: tree

```
Program[0,89] sourceType="module"
  body[0]: IfStatement[0,28]
    test: Literal[4,8] value=true raw="true"
    consequent: ExpressionStatement[10,16]
      expression: CallExpression[10,15]
        callee: Identifier[10,12] name="fn"
        arguments: Literal[13,14] value=1 raw="1"
    alternate: ExpressionStatement[22,28]
      expression: CallExpression[22,27]
        callee: Identifier[22,24] name="fn"
        arguments: Literal[25,26] value=2 raw="2"
  body[1]: IfStatement[29,58]
    test: Literal[33,38] value=false raw="false"
    consequent: ExpressionStatement[40,46]
      expression: CallExpression[40,45]
        callee: Identifier[40,42] name="fn"
        arguments: Literal[43,44] value=3 raw="3"
    alternate: ExpressionStatement[52,58]
      expression: CallExpression[52,57]
        callee: Identifier[52,54] name="fn"
        arguments: Literal[55,56] value=4 raw="4"
  body[2]: ExpressionStatement[59,89]
    expression: CallExpression[59,88]
      callee: Identifier[59,61] name="fn"
      arguments[0]: ConditionalExpression[62,71]
        test: Literal[62,63] value=1 raw="1"
        consequent: Identifier[66,67] name="a"
        alternate: Identifier[70,71] name="b"
      arguments[1]: LogicalExpression[73,79] operator="||"
        left: Literal[73,74] value=0 raw="0"
        right: Identifier[78,79] name="a"
      arguments[2]: LogicalExpression[81,87] operator="&&"
        left: Literal[81,82] value=1 raw="1"
        right: Identifier[86,87] name="a"
```

## prints {"mode":"beautify"}: code

```
if (true) fn(1); else fn(2);
if (false) fn(3); else fn(4);
fn(1 ? a : b, 0 || a, 1 && a);
```

## prints {"mode":"minify"}: code

```
if(true)fn(1);else fn(2);if(false)fn(3);else fn(4);fn(1?a:b,0||a,1&&a);
```

## prints {"mode":"copy"}: code

```
if (true) fn(1); else fn(2); if (false) fn(3); else fn(4); fn(1 ? a : b, 0 || a, 1 && a);
```
