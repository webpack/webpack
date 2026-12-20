## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] name[11,12] ;[12,13] name[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="let"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,13]
    expression: Identifier[11,12] name="a"
  body[2]: ExpressionStatement[14,16]
    expression: Identifier[14,15] name="a"
```

## prints {"mode":"beautify"}: code

```
let a = 1;
a;
a;
```

## prints {"mode":"minify"}: code

```
let a=1;a;a;
```
