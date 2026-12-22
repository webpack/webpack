## tokenizes: tokens

```
name[0,3] comment[4,9|6,7|4,6]/* if[10,12] ([13,14] name[14,15] )[15,16] {[17,18] }[18,19] end=20
```

## parses: tree

```
Program[0,20] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: IfStatement[10,19]
    test: Identifier[14,15] name="x"
    consequent: BlockStatement[17,19]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
