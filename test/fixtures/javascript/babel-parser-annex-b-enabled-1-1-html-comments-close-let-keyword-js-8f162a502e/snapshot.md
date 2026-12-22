## tokenizes: tokens

```
name[0,3] comment[4,9|6,7|4,6]/* comment[10,15|13,15|10,13]--> if[16,18] ([19,20] name[20,21] )[21,22] {[23,24] }[24,25] end=26
```

## parses: tree

```
Program[0,26] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: IfStatement[16,25]
    test: Identifier[20,21] name="x"
    consequent: BlockStatement[23,25]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
