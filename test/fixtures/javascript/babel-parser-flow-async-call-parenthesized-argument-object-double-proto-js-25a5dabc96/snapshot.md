## tokenizes: tokens

```
name[0,5] ?.[5,7] ([7,8] {[8,9] name[10,19] :[19,20] name[21,22] ,[22,23] name[24,33] :[33,34] name[35,36] }[37,38] )[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: ChainExpression[0,39]
      expression: CallExpression[0,39] optional
        callee: Identifier[0,5] name="async"
        arguments: ObjectExpression[8,38]
          properties[0]: Property[10,22] kind="init"
            key: Identifier[10,19] name="__proto__"
            value: Identifier[21,22] name="x"
          properties[1]: Property[24,36] kind="init"
            key: Identifier[24,33] name="__proto__"
            value: Identifier[35,36] name="y"
```

## parses: errors

```
warning[24,33]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:24)
```
