## tokenizes: tokens

```
error[1,7]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Literal[0,7] raw="/\\u{}/u"
```

## parses: errors

```
warning[1,7]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\u{}/: Invalid unicode escape (1:1)
```
