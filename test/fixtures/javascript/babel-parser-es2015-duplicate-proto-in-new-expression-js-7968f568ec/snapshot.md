## tokenizes: tokens

```
new[0,3] {[4,5] name[5,14] :[14,15] name[16,22] ,[22,23] name[24,33] :[33,34] name[35,41] }[41,42] .[42,43] name[43,52] ;[52,53] end=54
```

## parses: tree

```
Program[0,54] sourceType="module"
  body: ExpressionStatement[0,53]
    expression: NewExpression[0,52]
      callee: MemberExpression[4,52]
        object: ObjectExpression[4,42]
          properties[0]: Property[5,22] kind="init"
            key: Identifier[5,14] name="__proto__"
            value: Identifier[16,22] name="Number"
          properties[1]: Property[24,41] kind="init"
            key: Identifier[24,33] name="__proto__"
            value: Identifier[35,41] name="Number"
        property: Identifier[43,52] name="__proto__"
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
