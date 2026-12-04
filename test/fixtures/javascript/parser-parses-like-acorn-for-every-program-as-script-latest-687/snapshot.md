## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,15] :[15,16] num[17,18] ,[18,19] name[20,29] :[29,30] num[31,32] ,[32,33] name[34,35] :[35,36] name[37,38] =[39,40] num[41,42] }[43,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body: ExpressionStatement[0,45]
    expression: AssignmentExpression[0,44] operator="="
      left: Identifier[0,1] name="x"
      right: ObjectExpression[4,44]
        properties[0]: Property[6,18] kind="init"
          key: Identifier[6,15] name="__proto__"
          value: Literal[17,18] value=1 raw="1"
        properties[1]: Property[20,32] kind="init"
          key: Identifier[20,29] name="__proto__"
          value: Literal[31,32] value=2 raw="2"
        properties[2]: Property[34,42] kind="init"
          key: Identifier[34,35] name="a"
          value: AssignmentExpression[37,42] operator="="
            left: Identifier[37,38] name="b"
            right: Literal[41,42] value=1 raw="1"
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
