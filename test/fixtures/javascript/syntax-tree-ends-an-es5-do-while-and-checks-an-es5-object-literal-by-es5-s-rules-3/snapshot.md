## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] num[6,7] ,[7,8] name[9,10] :[10,11] num[12,13] }[14,15] )[15,16] ;[16,17] name[18,19] ;[19,20] end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: ObjectExpression[1,15]
      properties[0]: Property[3,7] kind="init"
        key: Identifier[3,4] name="a"
        value: Literal[6,7] value=1 raw="1"
      properties[1]: Property[9,13] kind="init"
        key: Identifier[9,10] name="a"
        value: Literal[12,13] value=2 raw="2"
  body[1]: ExpressionStatement[18,20]
    expression: Identifier[18,19] name="x"
```

## prints {"mode":"beautify"}: code

```
({ a: 1, a: 2 });
x;
```

## prints {"mode":"minify"}: code

```
({a:1,a:2});x;
```

## prints {"mode":"copy"}: code

```
({ a: 1, a: 2 }); x;
```
