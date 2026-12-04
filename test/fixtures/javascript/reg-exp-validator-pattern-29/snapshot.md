## tokenizes: tokens

```
error[1,22]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: Literal[0,22] raw="/(?<name>a)(?<name>b)/"
```

## parses: errors

```
warning[1,22]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(?<name>a)(?<name>b)/: Duplicate capture group name (1:1)
```
