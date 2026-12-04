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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```

## parses {"entry":"parseProgram","pos":5,"options":{},"fields":["childCount","source"]}: tree

```
Program[5,9] sourceType="module"
  body: ExpressionStatement[5,9]
    expression: Identifier[5,8] name="def"
```

## parses {"entry":"parseProgram","pos":5,"options":{},"fields":["childCount","source"]}: fields

```
Program[5,9] childCount=1 source="def;"
  ExpressionStatement[5,9] childCount=1 source="def;"
    Identifier[5,8] childCount=0 source="def"
```
