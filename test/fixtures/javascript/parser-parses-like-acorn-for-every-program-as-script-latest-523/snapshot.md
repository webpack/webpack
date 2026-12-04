## tokenizes: tokens

```
if[0,2] ([3,4] {[4,5] name[6,15] :[15,16] num[17,18] ,[18,19] name[20,29] :[29,30] num[31,32] }[33,34] )[34,35] {[36,37] }[37,38] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: IfStatement[0,38]
    test: ObjectExpression[4,34]
      properties[0]: Property[6,18] kind="init"
        key: Identifier[6,15] name="__proto__"
        value: Literal[17,18] value=1 raw="1"
      properties[1]: Property[20,32] kind="init"
        key: Identifier[20,29] name="__proto__"
        value: Literal[31,32] value=2 raw="2"
    consequent: BlockStatement[36,38]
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
