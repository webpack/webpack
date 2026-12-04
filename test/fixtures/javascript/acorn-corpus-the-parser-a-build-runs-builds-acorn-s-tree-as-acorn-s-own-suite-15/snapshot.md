## tokenizes: tokens

```
error[1,3]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] raw="/(/"
```

## parses: errors

```
warning[1,3]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /(/: Unterminated group (1:1)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] raw="/(/"
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[1,3]:invalid-regular-expression
```
