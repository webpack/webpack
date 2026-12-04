## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] null[16,20] ,[20,21] name[22,31] :[31,32] null[33,37] }[38,39] )[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: ObjectExpression[1,39]
      properties[0]: Property[3,20] kind="init"
        key: Literal[3,14] value="__proto__" raw="\"__proto__\""
        value: Literal[16,20] raw="null"
      properties[1]: Property[22,37] kind="init"
        key: Identifier[22,31] name="__proto__"
        value: Literal[33,37] raw="null"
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
