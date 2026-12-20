## tokenizes: tokens

```
name[0,8] ;[8,9] name[10,11] ;[11,12] name[13,33] ;[33,34] name[35,44] ;[44,45] end=45
```

## parses: tree

```
Program[0,45] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: Identifier[0,8] name="Function"
  body[1]: ExpressionStatement[10,12]
    expression: Identifier[10,11] name="x"
  body[2]: ExpressionStatement[13,34]
    expression: Identifier[13,33] name="internationalization"
  body[3]: ExpressionStatement[35,45]
    expression: Identifier[35,44] name="whileTrue"
```

## prints {"mode":"beautify"}: code

```
Function;
x;
internationalization;
whileTrue;
```

## prints {"mode":"minify"}: code

```
Function;x;internationalization;whileTrue;
```

## prints {"mode":"copy"}: code

```
Function; x; internationalization; whileTrue;
```
