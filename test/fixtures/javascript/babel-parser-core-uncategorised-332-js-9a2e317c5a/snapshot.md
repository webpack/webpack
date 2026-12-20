## tokenizes: tokens

```
{[0,1] {[1,2] }[2,3] regexp[4,9|5,8]=/foo/ }[9,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: BlockStatement[0,10]
    body[0]: BlockStatement[1,3]
    body[1]: ExpressionStatement[4,9]
      expression: Literal[4,9] raw="/foo/"
```

## prints {"mode":"beautify"}: code

```
{
  {}
  /foo/;
}
```

## prints {"mode":"minify"}: code

```
{{}/foo/}
```

## prints {"mode":"copy"}: code

```
{{}
/foo/}
```
