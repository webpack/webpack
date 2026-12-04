## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] error[9,9]:zero-digit-numeric-separator end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,11]:zero-digit-numeric-separator error[8,11]:invalid-or-missing-exponent
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed in legacy octal numeric literals (1:9)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,11] sourceType="script"
  body: VariableDeclaration[0,11] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,5] name="x"
      init: Literal[8,11] value=0 raw="0_1"
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: errors

```
warning[9,11]:zero-digit-numeric-separator
```
