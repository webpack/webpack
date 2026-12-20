## tokenizes: tokens

```
([0,1] [[1,2] {[2,3] name[4,13] :[13,14] name[15,16] ,[16,17] name[18,27] :[27,28] name[29,30] }[31,32] ][32,33] =[34,35] [[36,37] {[37,38] }[38,39] ][39,40] )[40,41] ;[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: AssignmentExpression[1,40] operator="="
      left: ArrayPattern[1,33]
        elements: ObjectPattern[2,32]
          properties[0]: Property[4,16] kind="init"
            key: Identifier[4,13] name="__proto__"
            value: Identifier[15,16] name="x"
          properties[1]: Property[18,30] kind="init"
            key: Identifier[18,27] name="__proto__"
            value: Identifier[29,30] name="y"
      right: ArrayExpression[36,40]
        elements: ObjectExpression[37,39]
```

## prints {"mode":"beautify"}: code

```
[{ __proto__: x, __proto__: y }] = [{}];
```

## prints {"mode":"minify"}: code

```
[{__proto__:x,__proto__:y}]=[{}];
```

## prints {"mode":"copy"}: code

```
([{ __proto__: x, __proto__: y }] = [{}]);

```
