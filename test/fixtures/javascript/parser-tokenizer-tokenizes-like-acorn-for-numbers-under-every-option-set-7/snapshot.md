## tokenizes: tokens

```
error[1,1]:zero-digit-numeric-separator end=1
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[1,3]:zero-digit-numeric-separator error[0,3]:invalid-or-missing-exponent
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed in legacy octal numeric literals (1:1)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,3] sourceType="script"
  body: ExpressionStatement[0,3]
    expression: Literal[0,3] value=0 raw="0_1"
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: errors

```
warning[1,3]:zero-digit-numeric-separator
```
