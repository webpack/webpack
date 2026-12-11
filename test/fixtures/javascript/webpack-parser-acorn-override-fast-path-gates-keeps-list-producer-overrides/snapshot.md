## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] ;[16,17] name[18,19] ([19,20] num[20,21] ,[21,22] [[23,24] num[24,25] ,[25,26] num[27,28] ][28,29] )[29,30] ;[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body[0]: VariableDeclaration[0,17] kind="const"
    declarations: VariableDeclarator[6,16]
      id: Identifier[6,7] name="s"
      init: SequenceExpression[11,15]
        expressions[0]: Identifier[11,12] name="a"
        expressions[1]: Identifier[14,15] name="b"
  body[1]: ExpressionStatement[18,31]
    expression: CallExpression[18,30]
      callee: Identifier[18,19] name="f"
      arguments[0]: Literal[20,21] value=1 raw="1"
      arguments[1]: ArrayExpression[23,29]
        elements[0]: Literal[24,25] value=2 raw="2"
        elements[1]: Literal[27,28] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
const s = (a, b);
f(1, [2, 3]);
```

## prints {"mode":"minify"}: code

```
const s=(a,b);f(1,[2,3]);
```

## prints {"mode":"copy"}: code

```
const s = (a, b); f(1, [2, 3]);
```
