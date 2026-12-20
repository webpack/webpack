## tokenizes: tokens

```
name[0,1] comment[2,12|4,12|2,4]// name[13,14] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body[0]: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
  body[1]: ExpressionStatement[13,14]
    expression: Identifier[13,14] name="b"
```

## prints {"mode":"beautify"}: code

```
a;
b;
```

## prints {"mode":"minify"}: code

```
a;b;
```

## prints {"mode":"copy"}: code

```
a // comment
b

```
