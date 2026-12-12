## tokenizes: tokens

```
do[0,2] ;[3,4] while[5,10] ([11,12] num[12,13] )[13,14] ;[14,15] ([16,17] {[17,18] name[19,20] :[20,21] num[22,23] ,[23,24] name[25,26] :[26,27] {[28,29] name[30,31] :[31,32] num[33,34] }[35,36] }[37,38] )[38,39] ;[39,40] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: DoWhileStatement[0,15]
    body: EmptyStatement[3,4]
    test: Literal[12,13] value=0 raw="0"
  body[1]: ExpressionStatement[16,40]
    expression: ObjectExpression[17,38]
      properties[0]: Property[19,23] kind="init"
        key: Identifier[19,20] name="a"
        value: Literal[22,23] value=1 raw="1"
      properties[1]: Property[25,36] kind="init"
        key: Identifier[25,26] name="b"
        value: ObjectExpression[28,36]
          properties: Property[30,34] kind="init"
            key: Identifier[30,31] name="c"
            value: Literal[33,34] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
do {} while (0);
({ a: 1, b: { c: 2 } });
```

## prints {"mode":"minify"}: code

```
do{}while(0);({a:1,b:{c:2}});
```

## prints {"mode":"copy"}: code

```
do ; while (0); ({ a: 1, b: { c: 2 } });
```
