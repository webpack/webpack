## tokenizes: tokens

```
if[0,2] ([3,4] num[4,5] )[5,6] name[7,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body[0]: IfStatement[0,10]
    test: Literal[4,5] value=1 raw="1"
    consequent: ExpressionStatement[7,10]
      expression: Identifier[7,10] name="let"
  body[1]: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:7)
```
