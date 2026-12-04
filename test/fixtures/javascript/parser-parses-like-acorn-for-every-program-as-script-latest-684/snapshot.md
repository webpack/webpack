## tokenizes: tokens

```
name[0,1] =[2,3] !/~[4,5] {[5,6] name[7,16] :[16,17] num[18,19] ,[19,20] name[21,30] :[30,31] num[32,33] }[34,35] ;[35,36] end=36
```

## parses: tree

```
Program[0,36] sourceType="module"
  body: ExpressionStatement[0,36]
    expression: AssignmentExpression[0,35] operator="="
      left: Identifier[0,1] name="x"
      right: UnaryExpression[4,35] prefix operator="!"
        argument: ObjectExpression[5,35]
          properties[0]: Property[7,19] kind="init"
            key: Identifier[7,16] name="__proto__"
            value: Literal[18,19] value=1 raw="1"
          properties[1]: Property[21,33] kind="init"
            key: Identifier[21,30] name="__proto__"
            value: Literal[32,33] value=2 raw="2"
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
throws: Redefinition of __proto__ property (1:21)
```
