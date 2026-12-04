## tokenizes: tokens

```
error[1,27]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,28]
    expression: Literal[0,27] raw="/\\p{ID_Compat_Math_Start}/u"
```

## parses: errors

```
warning[1,27]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\p{ID_Compat_Math_Start}/: Invalid property name (1:1)
```
