## tokenizes: tokens

```
([0,1] {[1,2] name[5,14] :[14,15] name[16,17] ,[17,18] name[21,30] :[30,31] name[32,33] ,[33,34] }[35,36] )[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: ObjectExpression[1,36]
      properties[0]: Property[5,17] kind="init"
        key: Identifier[5,14] name="__proto__"
        value: Identifier[16,17] name="a"
      properties[1]: Property[21,33] kind="init"
        key: Identifier[21,30] name="__proto__"
        value: Identifier[32,33] name="a"
```

## parses: errors

```
warning[21,30]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (3:2)
```
