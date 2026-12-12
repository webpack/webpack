## tokenizes: tokens

```
for[0,3] ([4,5] name[5,6] name[7,9] name[10,11] )[11,12] ;[12,13] ([14,15] {[15,16] name[17,18] ,[18,19] name[20,21] ([21,22] )[22,23] {[24,25] }[25,26] }[27,28] )[28,29] ;[29,30] ([31,32] )[32,33] =>[34,36] num[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ForOfStatement[0,13]
    left: Identifier[5,6] name="a"
    right: Identifier[10,11] name="b"
    body: EmptyStatement[12,13]
  body[1]: ExpressionStatement[14,30]
    expression: ObjectExpression[15,28]
      properties[0]: Property[17,18] shorthand kind="init"
        key: Identifier[17,18] name="c"
        value: Identifier[17,18] name="c"
      properties[1]: Property[20,26] method kind="init"
        key: Identifier[20,21] name="d"
        value: FunctionExpression[21,26]
          body: BlockStatement[24,26]
  body[2]: ExpressionStatement[31,39]
    expression: ArrowFunctionExpression[31,38] expression
      body: Literal[37,38] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
for (a of b) ;
({ c: c, d() {} });
() => 1;
```

## prints {"mode":"minify"}: code

```
for(a of b);({c:c,d(){}});()=>1;
```

## prints {"mode":"copy"}: code

```
for (a of b); ({ c, d() {} }); () => 1;

```
