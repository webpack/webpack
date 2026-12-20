## tokenizes: tokens

```
if[0,2] ([3,4] true[4,8] )[8,9] {[10,11] }[12,13] regexp[15,20|16,19]=/foo/ end=20
```

## parses: tree

```
Program[0,20] sourceType="module"
  body[0]: IfStatement[0,13]
    test: Literal[4,8] value=true raw="true"
    consequent: BlockStatement[10,13]
  body[1]: ExpressionStatement[15,20]
    expression: Literal[15,20] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
if (true) {}

/foo/;
```

## prints {"mode":"minify"}: code

```
if(true){}/foo/;
```

## prints {"mode":"copy"}: code

```
if (true) {
}

/foo/
```
