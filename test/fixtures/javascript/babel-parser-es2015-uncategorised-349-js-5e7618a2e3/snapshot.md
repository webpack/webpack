## tokenizes: tokens

```
([0,1] {[1,2] string[3,14|4,13]="__proto__" :[14,15] num[16,17] ,[17,18] name[19,28] :[28,29] num[30,31] }[32,33] )[33,34] end=34
```

## parses: tree

```
Program[0,34] sourceType="module"
  body: ExpressionStatement[0,34]
    expression: ObjectExpression[1,33]
      properties[0]: Property[3,17] kind="init"
        key: Literal[3,14] value="__proto__" raw="'__proto__'"
        value: Literal[16,17] value=1 raw="1"
      properties[1]: Property[19,31] kind="init"
        key: Identifier[19,28] name="__proto__"
        value: Literal[30,31] value=2 raw="2"
```

## parses: errors

```
warning[19,28]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:19)
```
