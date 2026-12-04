## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] error[9,10]:unexpected-numeric-separator end=9
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,10]
      id: Identifier[4,5] name="x"
      init: Literal[8,10] value=1 raw="1_"
```

## parses: errors

```
warning[9,10]:unexpected-numeric-separator
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Numeric separator is not allowed at the last of digits (1:9)
```
