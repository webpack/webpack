## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] name[14,15] ,[15,16] name[17,26] :[26,27] name[28,29] ,[29,30] name[31,32] :[32,33] name[34,35] }[36,37] )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: ObjectExpression[1,37]
      properties[0]: Property[3,15] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Identifier[14,15] name="a"
      properties[1]: Property[17,29] kind="init"
        key: Identifier[17,26] name="__proto__"
        value: Identifier[28,29] name="b"
      properties[2]: Property[31,35] kind="init"
        key: Identifier[31,32] name="c"
        value: Identifier[34,35] name="d"
```

## parses: errors

```
warning[17,26]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:17)
```
