## tokenizes: tokens

```
error[1,12]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: Literal[0,12] raw="/[\\q{z}-a]/v"
```

## parses: errors

```
warning[1,12]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /[\q{z}-a]/: Unterminated character class (1:1)
```
