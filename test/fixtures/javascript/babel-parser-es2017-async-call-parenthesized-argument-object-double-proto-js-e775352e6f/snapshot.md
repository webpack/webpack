## tokenizes: tokens

```
name[0,5] ([5,6] {[6,7] name[8,17] :[17,18] name[19,20] ,[20,21] name[22,31] :[31,32] name[33,34] }[35,36] )[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body: ExpressionStatement[0,37]
    expression: CallExpression[0,37]
      callee: Identifier[0,5] name="async"
      arguments: ObjectExpression[6,36]
        properties[0]: Property[8,20] kind="init"
          key: Identifier[8,17] name="__proto__"
          value: Identifier[19,20] name="x"
        properties[1]: Property[22,34] kind="init"
          key: Identifier[22,31] name="__proto__"
          value: Identifier[33,34] name="y"
```

## parses: errors

```
warning[22,31]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:22)
```
