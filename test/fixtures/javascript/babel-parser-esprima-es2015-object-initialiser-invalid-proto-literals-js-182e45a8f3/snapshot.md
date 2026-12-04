## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] null[16,20] ,[20,21] string[22,33|23,32]="__proto__" :[33,34] null[35,39] }[40,41] )[41,42] end=43
```

## parses: tree

```
Program[0,43] sourceType="module"
  body: ExpressionStatement[0,42]
    expression: ObjectExpression[1,41]
      properties[0]: Property[3,20] kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,20] raw="null"
      properties[1]: Property[22,39] kind="init"
        key: Literal[22,33] value="__proto__" raw="'__proto__'"
        value: Literal[35,39] raw="null"
```

## parses: errors

```
warning[22,33]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:22)
```
