## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] null[14,18] ,[18,19] string[20,31|21,30]="__proto__" :[31,32] null[33,37] }[38,39] )[39,40] end=41
```

## parses: tree

```
Program[0,41] sourceType="module"
  body: ExpressionStatement[0,40]
    expression: ObjectExpression[1,39]
      properties[0]: Property[3,18] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,18] raw="null"
      properties[1]: Property[20,37] kind="init"
        key: Literal[20,31] value="__proto__" raw="\"__proto__\""
        value: Literal[33,37] raw="null"
```

## parses: errors

```
warning[20,31]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:20)
```
