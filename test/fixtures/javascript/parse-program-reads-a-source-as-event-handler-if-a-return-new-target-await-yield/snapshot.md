## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] return[7,13] new[14,17] .[17,18] name[18,24] ;[24,25] name[26,31] =[32,33] name[34,39] =[40,41] num[42,43] ;[43,44] with[45,49] ([50,51] name[51,52] )[52,53] {[54,55] }[55,56] end=56
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,13]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:7)
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: tree

```
Program[0,56] sourceType="script"
  body[0]: IfStatement[0,25]
    test: Identifier[4,5] name="a"
    consequent: ReturnStatement[7,25]
      argument: MetaProperty[14,24]
        meta: Identifier[14,17] name="new"
        property: Identifier[18,24] name="target"
  body[1]: ExpressionStatement[26,44]
    expression: AssignmentExpression[26,43] operator="="
      left: Identifier[26,31] name="await"
      right: AssignmentExpression[34,43] operator="="
        left: Identifier[34,39] name="yield"
        right: Literal[42,43] value=1 raw="1"
  body[2]: WithStatement[45,56]
    object: Identifier[51,52] name="a"
    body: BlockStatement[54,56]
```
