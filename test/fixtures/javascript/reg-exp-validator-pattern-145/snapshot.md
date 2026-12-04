## tokenizes: tokens

```
error[1,9]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: Literal[0,9] raw="/[\\w-a]/u"
```

## parses: errors

```
warning[1,9]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /[\w-a]/: Invalid character class (1:1)
```
