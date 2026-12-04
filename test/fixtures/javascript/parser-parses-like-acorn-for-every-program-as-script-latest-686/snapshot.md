## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] +/-[6,7] {[8,9] name[10,19] :[19,20] num[21,22] ,[22,23] name[24,33] :[33,34] num[35,36] }[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: ExpressionStatement[0,39]
    expression: AssignmentExpression[0,38] operator="="
      left: Identifier[0,1] name="x"
      right: BinaryExpression[4,38] operator="+"
        left: Identifier[4,5] name="a"
        right: ObjectExpression[8,38]
          properties[0]: Property[10,22] kind="init"
            key: Identifier[10,19] name="__proto__"
            value: Literal[21,22] value=1 raw="1"
          properties[1]: Property[24,36] kind="init"
            key: Identifier[24,33] name="__proto__"
            value: Literal[35,36] value=2 raw="2"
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
