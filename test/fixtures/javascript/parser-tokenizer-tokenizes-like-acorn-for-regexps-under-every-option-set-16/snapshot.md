## tokenizes: tokens

```
regexp[0,17|1,16]=/(?<a>x)|(?<a>y)/ end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[0,17] raw="/(?<a>x)|(?<a>y)/"
```

## prints {"mode":"beautify"}: code

```
/(?<a>x)|(?<a>y)/;
```

## prints {"mode":"copy"}: code

```
/(?<a>x)|(?<a>y)/
```
