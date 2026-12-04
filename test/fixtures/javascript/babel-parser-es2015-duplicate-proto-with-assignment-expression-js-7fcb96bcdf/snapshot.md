## tokenizes: tokens

```
([0,1] {[1,2] name[5,14] :[14,15] name[16,17] ,[17,18] name[21,30] :[30,31] name[32,33] ,[33,34] name[37,38] :[38,39] name[40,41] =[42,43] num[44,45] }[46,47] )[47,48] end=49
```

## parses: tree

```
Program[0,49] sourceType="module"
  body: ExpressionStatement[0,48]
    expression: ObjectExpression[1,47]
      properties[0]: Property[5,17] kind="init"
        key: Identifier[5,14] name="__proto__"
        value: Identifier[16,17] name="a"
      properties[1]: Property[21,33] kind="init"
        key: Identifier[21,30] name="__proto__"
        value: Identifier[32,33] name="a"
      properties[2]: Property[37,45] kind="init"
        key: Identifier[37,38] name="a"
        value: AssignmentExpression[40,45] operator="="
          left: Identifier[40,41] name="a"
          right: Literal[44,45] value=1 raw="1"
```

## parses: errors

```
warning[21,30]:duplicate-proto
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (3:2)
```
