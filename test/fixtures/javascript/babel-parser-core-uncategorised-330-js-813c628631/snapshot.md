## tokenizes: tokens

```
{[0,1] }[1,2] regexp[3,8|4,7]=/foo/ end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body[0]: BlockStatement[0,2]
  body[1]: ExpressionStatement[3,8]
    expression: Literal[3,8] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
{}
/foo/;
```

## prints {"mode":"minify"}: code

```
{}/foo/;
```

## prints {"mode":"copy"}: code

```
{}
/foo/
```
