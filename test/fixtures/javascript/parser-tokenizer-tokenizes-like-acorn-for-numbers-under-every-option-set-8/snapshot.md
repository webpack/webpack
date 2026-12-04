## tokenizes: tokens

```
error[2,2]:zero-digit-numeric-separator end=2
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[2,4]:zero-digit-numeric-separator error[0,4]:invalid-or-missing-exponent
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed in legacy octal numeric literals (1:2)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,4] sourceType="script"
  body: ExpressionStatement[0,4]
    expression: Literal[0,4] value=81 raw="08_1"
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: errors

```
warning[2,4]:zero-digit-numeric-separator
```
