## tokenizes: tokens

```
name[0,3] comment[4,10|8,10|4,8]<!-- if[11,13] ([14,15] name[15,16] )[16,17] {[18,19] }[19,20] end=21
```

## parses: tree

```
Program[0,21] sourceType="script"
  body[0]: ExpressionStatement[0,3]
    expression: Identifier[0,3] name="let"
  body[1]: IfStatement[11,20]
    test: Identifier[15,16] name="x"
    consequent: BlockStatement[18,20]
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'let' is reserved (1:0)
```
