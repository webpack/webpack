## tokenizes: tokens

```
comment[0,3|2,3|0,2]#! if[4,6] ([7,8] name[8,9] )[9,10] return[11,17] new[18,21] .[21,22] name[22,28] ;[28,29] name[30,35] =[36,37] num[38,39] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,17]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:7)
```

## parses {"entry":"parseProgram","options":{"sourceType":"commonjs"}}: tree

```
Program[0,39] sourceType="script"
  body[0]: IfStatement[4,29]
    test: Identifier[8,9] name="a"
    consequent: ReturnStatement[11,29]
      argument: MetaProperty[18,28]
        meta: Identifier[18,21] name="new"
        property: Identifier[22,28] name="target"
  body[1]: ExpressionStatement[30,39]
    expression: AssignmentExpression[30,39] operator="="
      left: Identifier[30,35] name="await"
      right: Literal[38,39] value=1 raw="1"
```
