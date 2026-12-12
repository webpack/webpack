## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] name[14,15] ,[15,16] name[17,26] :[26,27] name[28,29] }[30,31] =[32,33] {[34,35] }[35,36] )[36,37] ;[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: AssignmentExpression[1,36] operator="="
      left: ObjectPattern[1,31]
        properties[0]: Property[3,15] kind="init"
          key: Identifier[3,12] name="__proto__"
          value: Identifier[14,15] name="x"
        properties[1]: Property[17,29] kind="init"
          key: Identifier[17,26] name="__proto__"
          value: Identifier[28,29] name="y"
      right: ObjectExpression[34,36]
```

## prints {"mode":"beautify"}: code

```
({ __proto__: x, __proto__: y } = {});
```

## prints {"mode":"minify"}: code

```
({__proto__:x,__proto__:y}={});
```

## prints {"mode":"copy"}: code

```
({ __proto__: x, __proto__: y } = {});

```
