## tokenizes: tokens

```
[[0,1] {[1,2] name[2,3] :[3,4] [[5,6] ([6,7] [[7,8] name[8,9] =[10,11] num[12,13] ][13,14] )[14,15] ][15,16] }[16,17] ][17,18] =[19,20] name[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,22] operator="="
      left: ArrayPattern[0,18]
        elements: ObjectPattern[1,17]
          properties: Property[2,16] kind="init"
            key: Identifier[2,3] name="b"
            value: ArrayPattern[5,16]
              elements: ArrayPattern[7,14]
                elements: AssignmentPattern[8,13]
                  left: Identifier[8,9] name="a"
                  right: Literal[12,13] value=1 raw="1"
      right: Identifier[21,22] name="t"
```

## parses: errors

```
warning[6,7]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:6)
```
