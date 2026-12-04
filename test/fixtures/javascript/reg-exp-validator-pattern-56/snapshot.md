## tokenizes: tokens

```
error[1,10]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: Literal[0,10] raw="/(?<a\\>a)/"
```

## parses: errors

```
warning[1,10]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?<a\>a)/: Invalid capture group name (1:1)
```
