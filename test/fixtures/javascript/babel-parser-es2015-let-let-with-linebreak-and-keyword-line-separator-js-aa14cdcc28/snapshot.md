## tokenizes: tokens

```
name[0,3] if[4,6] ([7,8] name[8,9] )[9,10] {[11,12] }[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: IfStatement[4,13]
    test: Identifier[8,9] name="x"
    consequent: BlockStatement[11,13]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
