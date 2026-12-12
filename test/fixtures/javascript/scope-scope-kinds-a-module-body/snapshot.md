## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,13]
    expression: Identifier[11,12] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
a;
```

## prints {"mode":"minify"}: code

```
var a=1;a;
```

## prints {"mode":"copy"}: code

```
var a = 1; a;
```
