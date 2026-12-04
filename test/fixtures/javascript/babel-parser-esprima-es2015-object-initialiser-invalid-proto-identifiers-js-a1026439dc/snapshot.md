## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] name[20,29] :[29,30] null[31,35] }[36,37] )[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,38]
    expression: ObjectExpression[1,37]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,35] kind="init"
        key: Identifier[20,29] name="__proto__"
        value: Literal[31,35] raw="null"
```

## parses: errors

```
warning[20,29]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:20)
```
