## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] }[3,4] )[4,5] =[6,7] num[8,9] ;[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: AssignmentExpression[0,9] operator="="
      left: ObjectPattern[1,4]
        properties: Property[2,3] shorthand kind="init"
          key: Identifier[2,3] name="a"
          value: Identifier[2,3] name="a"
      right: Literal[8,9] value=1 raw="1"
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
