## tokenizes: tokens

```
error[1,6]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,7] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: Literal[0,6] raw="/\\c1/u"
```

## parses: errors

```
warning[1,6]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\c1/: Invalid unicode escape (1:1)
```
