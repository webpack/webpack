## tokenizes: tokens

```
name[0,1] ([1,2] ...[2,5] name[5,6] )[6,7] ;[7,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] ;[15,16] ([17,18] {[18,19] name[20,21] :[21,22] num[23,24] }[25,26] )[26,27] ;[27,28] name[29,30] /[31,32] name[33,34] ;[34,35] name[36,37] _=[38,40] name[41,42] ;[42,43] name[44,45] =[46,47] regexp[48,53|49,51|52,53]=/re/g ;[53,54] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body[0]: ExpressionStatement[0,8]
    expression: CallExpression[0,7]
      callee: Identifier[0,1] name="f"
      arguments: SpreadElement[2,6]
        argument: Identifier[5,6] name="a"
  body[1]: ExpressionStatement[9,16]
    expression: ArrayExpression[9,15]
      elements[0]: Identifier[10,11] name="a"
      elements[1]: Identifier[13,14] name="b"
  body[2]: ExpressionStatement[17,28]
    expression: ObjectExpression[18,26]
      properties: Property[20,24] kind="init"
        key: Identifier[20,21] name="a"
        value: Literal[23,24] value=1 raw="1"
  body[3]: ExpressionStatement[29,35]
    expression: BinaryExpression[29,34] operator="/"
      left: Identifier[29,30] name="x"
      right: Identifier[33,34] name="y"
  body[4]: ExpressionStatement[36,43]
    expression: AssignmentExpression[36,42] operator="/="
      left: Identifier[36,37] name="x"
      right: Identifier[41,42] name="y"
  body[5]: ExpressionStatement[44,54]
    expression: AssignmentExpression[44,53] operator="="
      left: Identifier[44,45] name="x"
      right: Literal[48,53] raw="/re/g"
```

## prints {"mode":"beautify"}: code

```
f(...a);
[a, b];
({ a: 1 });
x / y;
x /= y;
x = /re/g;
```

## prints {"mode":"minify"}: code

```
f(...a);[a,b];({a:1});x/y;x/=y;x=/re/g;
```

## prints {"mode":"copy"}: code

```
f(...a); [a, b]; ({ a: 1 }); x / y; x /= y; x = /re/g;
```
