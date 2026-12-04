## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] num[14,15] ,[15,16] name[17,26] :[26,27] num[28,29] }[30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ObjectExpression[1,31]
      properties[0]: Property[3,15] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,15] value=1 raw="1"
      properties[1]: Property[17,29] kind="init"
        key: Identifier[17,26] name="__proto__"
        value: Literal[28,29] value=2 raw="2"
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

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ObjectExpression[1,31]
      properties[0]: Property[3,15] kind="init"
        key: Identifier[3,12] name="__proto__"
        value: Literal[14,15] value=1 raw="1"
      properties[1]: Property[17,29] kind="init"
        key: Identifier[17,26] name="__proto__"
        value: Literal[28,29] value=2 raw="2"
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[17,26]:duplicate-proto
```
