## tokenizes: tokens

```
name[0,3] name[5,8] ;[8,9] end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,8]:unexpected-token
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```

## parses {"entry":"parseProgram","pos":5,"options":{}}: tree

```
Program[5,9] sourceType="module"
  body: ExpressionStatement[5,9]
    expression: Identifier[5,8] name="def"
```
