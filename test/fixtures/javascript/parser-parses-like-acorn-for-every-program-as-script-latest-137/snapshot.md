## tokenizes: tokens

```
name[0,1] =[2,3] error[5,5]:zero-digit-numeric-separator end=5
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,7]:zero-digit-numeric-separator error[4,7]:invalid-or-missing-exponent
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed in legacy octal numeric literals (1:5)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,8] sourceType="script"
  body: ExpressionStatement[0,8]
    expression: AssignmentExpression[0,7] operator="="
      left: Identifier[0,1] name="x"
      right: Literal[4,7] value=0 raw="0_1"
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: errors

```
warning[5,7]:zero-digit-numeric-separator
```
