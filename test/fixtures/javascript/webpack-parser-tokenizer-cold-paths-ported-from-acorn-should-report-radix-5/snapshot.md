## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] error[10,10]:unexpected-numeric-separator end=10
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,5] name="x"
      init: Literal[8,12] value=12 raw="1__2"
```

## parses: errors

```
warning[10,12]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator must be exactly one underscore (1:10)
```
