## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] name[14,15] ,[15,16] [[17,18] name[18,27] ][27,28] :[28,29] name[30,31] ,[31,32] name[33,42] ([42,43] )[43,44] {[45,46] }[46,47] }[48,49] )[49,50] ;[50,51] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,51]
    expression: ObjectExpression[1,49]
      properties[0]: Property[3,15] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Identifier[14,15] name="a"
      properties[1]: Property[17,31] computed kind="init"
        key: Identifier[18,27] name="__proto__"
        value: Identifier[30,31] name="b"
      properties[2]: Property[33,47] method kind="init"
        key: Identifier[33,42] name="__proto__"
        value: FunctionExpression[42,47]
          body: BlockStatement[45,47]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: a, [__proto__]: b, __proto__() {} });
```

## prints {"mode":"minify"}: code

```
({__proto__:a,[__proto__]:b,__proto__(){}});
```
