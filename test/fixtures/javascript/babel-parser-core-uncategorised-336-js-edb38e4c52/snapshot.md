## tokenizes: tokens

```
{[0,1] [[1,2] num[2,3] ][3,4] }[4,5] regexp[6,11|7,10]=/foo/ end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body[0]: BlockStatement[0,5]
    body: ExpressionStatement[1,4]
      expression: ArrayExpression[1,4]
        elements: Literal[2,3] value=1 raw="1"
  body[1]: ExpressionStatement[6,11]
    expression: Literal[6,11] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
{
  [1];
}
/foo/;
```

## prints {"mode":"minify"}: code

```
{[1]}/foo/;
```

## prints {"mode":"copy"}: code

```
{[1]}
/foo/
```
