## tokenizes: tokens

```
[[0,1] ([1,2] {[2,3] name[4,5] :[5,6] [[7,8] name[8,9] =[10,11] num[12,13] ][13,14] }[14,15] )[15,16] ][16,17] =[18,19] name[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body: ExpressionStatement[0,21]
    expression: AssignmentExpression[0,21] operator="="
      left: ArrayPattern[0,17]
        elements: ObjectPattern[2,15]
          properties: Property[4,14] kind="init"
            key: Identifier[4,5] name="a"
            value: ArrayPattern[7,14]
              elements: AssignmentPattern[8,13]
                left: Identifier[8,9] name="b"
                right: Literal[12,13] value=2 raw="2"
      right: Identifier[20,21] name="t"
```

## parses: errors

```
warning[1,2]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:1)
```
