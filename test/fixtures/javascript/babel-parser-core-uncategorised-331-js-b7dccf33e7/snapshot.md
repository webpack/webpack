## tokenizes: tokens

```
name[0,1] ++/--[1,3] {[4,5] }[5,6] regexp[7,12|8,11]=/foo/ end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body[0]: ExpressionStatement[0,3]
    expression: UpdateExpression[0,3] operator="++"
      argument: Identifier[0,1] name="x"
  body[1]: BlockStatement[4,6]
  body[2]: ExpressionStatement[7,12]
    expression: Literal[7,12] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
x++;
{}
/foo/;
```

## prints {"mode":"minify"}: code

```
x++;{}/foo/;
```

## prints {"mode":"copy"}: code

```
x++
{}
/foo/
```
