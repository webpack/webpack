## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] }[3,4] )[4,5] =[6,7] {[8,9] name[9,10] :[10,11] num[12,13] }[13,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: AssignmentExpression[0,14] operator="="
      left: ObjectPattern[1,4]
        properties: Property[2,3] shorthand kind="init"
          key: Identifier[2,3] name="x"
          value: Identifier[2,3] name="x"
      right: ObjectExpression[8,14]
        properties: Property[9,13] kind="init"
          key: Identifier[9,10] name="x"
          value: Literal[12,13] value=1 raw="1"
```

## parses: errors

```
warning[0,1]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:0)
```
